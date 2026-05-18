import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function UploadPage() {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string>('');
  const [processing, setProcessing] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setError('');

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileValidation(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    if (e.target.files && e.target.files[0]) {
      handleFileValidation(e.target.files[0]);
    }
  };

  const handleFileValidation = (selectedFile: File) => {
    const validTypes = ['text/csv', 'text/plain', 'application/csv'];
    const validExtensions = ['.csv', '.txt'];
    const fileExtension = selectedFile.name.substring(selectedFile.name.lastIndexOf('.')).toLowerCase();

    if (!validTypes.includes(selectedFile.type) && !validExtensions.includes(fileExtension)) {
      setError('Please upload a CSV or TXT file only');
      setFile(null);
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      setFile(null);
      return;
    }

    setFile(selectedFile);
  };

  const processFile = (fileContent: string): any => {
    const detections: any[] = [];
    
    // Aadhaar pattern: 12 digits with optional spaces/hyphens
    const aadhaarRegex = /\b\d{4}\s?\d{4}\s?\d{4}\b/g;
    // PAN pattern: 5 letters, 4 digits, 1 letter
    const panRegex = /\b[A-Z]{5}\d{4}[A-Z]\b/g;
    // Credit card pattern: 13-19 digits with optional spaces/hyphens
    const creditCardRegex = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g;
    // Email pattern
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;

    const lines = fileContent.split('\n');
    let maskedContent = fileContent;

    lines.forEach((line, lineIndex) => {
      // Detect Aadhaar
      let match;
      while ((match = aadhaarRegex.exec(line)) !== null) {
        detections.push({
          type: 'Aadhaar',
          value: match[0],
          line: lineIndex + 1,
          position: match.index
        });
        const masked = 'XXXX XXXX ' + match[0].slice(-4);
        maskedContent = maskedContent.replace(match[0], masked);
      }

      // Detect PAN
      const panMatches = line.matchAll(panRegex);
      for (const match of panMatches) {
        detections.push({
          type: 'PAN',
          value: match[0],
          line: lineIndex + 1,
          position: match.index
        });
        const masked = 'XXX' + match[0].slice(3, 7) + 'X';
        maskedContent = maskedContent.replace(match[0], masked);
      }

      // Detect Credit Card
      const ccMatches = line.matchAll(creditCardRegex);
      for (const match of ccMatches) {
        detections.push({
          type: 'Credit Card',
          value: match[0],
          line: lineIndex + 1,
          position: match.index
        });
        const masked = 'XXXX XXXX XXXX ' + match[0].replace(/[\s-]/g, '').slice(-4);
        maskedContent = maskedContent.replace(match[0], masked);
      }

      // Detect Email
      const emailMatches = line.matchAll(emailRegex);
      for (const match of emailMatches) {
        detections.push({
          type: 'Email',
          value: match[0],
          line: lineIndex + 1,
          position: match.index
        });
        const [username, domain] = match[0].split('@');
        const masked = username.charAt(0) + '***@' + domain;
        maskedContent = maskedContent.replace(match[0], masked);
      }
    });

    return { detections, maskedContent };
  };

  const handleSubmit = async () => {
    if (!file) {
      setError('Please select a file to upload');
      return;
    }

    setProcessing(true);
    setError('');

    try {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        const { detections, maskedContent } = processFile(content);

        // Store results in sessionStorage
        sessionStorage.setItem('detectionResults', JSON.stringify({
          fileName: file.name,
          fileSize: file.size,
          detections,
          maskedContent,
          uploadDate: new Date().toISOString()
        }));

        setProcessing(false);
        navigate('/results');
      };

      reader.onerror = () => {
        setError('Failed to read file. Please try again.');
        setProcessing(false);
      };

      reader.readAsText(file);
    } catch (err) {
      setError('An error occurred while processing the file');
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 py-16">
        <div className="max-w-[100rem] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="font-heading text-5xl lg:text-6xl font-black text-primary-foreground uppercase mb-6">
              Upload File
            </h1>
            <p className="font-paragraph text-lg text-primary-foreground/80 max-w-3xl">
              Upload your CSV or text file to automatically detect and mask sensitive personal information
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Upload Area */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <Card className="bg-secondary border-0 p-8">
                <div
                  className={`border-2 border-dashed rounded-lg p-12 text-center transition-all ${
                    dragActive
                      ? 'border-accentmintgreen bg-accentmintgreen/10'
                      : 'border-primary-foreground/30 hover:border-accentmintgreen/50'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <Upload className="w-16 h-16 text-accentmintgreen mx-auto mb-6" />
                  
                  <h3 className="font-heading text-2xl font-bold text-primary-foreground uppercase mb-4">
                    Drop File Here
                  </h3>
                  
                  <p className="font-paragraph text-sm text-primary-foreground/70 mb-6">
                    or click to browse
                  </p>

                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    accept=".csv,.txt,text/csv,text/plain"
                    onChange={handleFileChange}
                  />
                  
                  <label htmlFor="file-upload">
                    <Button
                      type="button"
                      className="bg-accentmintgreen text-primary hover:bg-accentmintgreen/90 font-heading uppercase tracking-wider font-bold"
                      onClick={() => document.getElementById('file-upload')?.click()}
                    >
                      Select File
                    </Button>
                  </label>

                  {file && (
                    <div className="mt-6 p-4 bg-primary/30 rounded-lg">
                      <div className="flex items-center justify-center gap-3">
                        <FileText className="w-5 h-5 text-accentmintgreen" />
                        <span className="font-paragraph text-sm text-primary-foreground">
                          {file.name}
                        </span>
                        <CheckCircle2 className="w-5 h-5 text-accentmintgreen" />
                      </div>
                      <p className="font-paragraph text-xs text-primary-foreground/60 mt-2">
                        {(file.size / 1024).toFixed(2)} KB
                      </p>
                    </div>
                  )}
                </div>

                {error && (
                  <Alert className="mt-6 bg-destructive/10 border-destructive">
                    <AlertCircle className="h-4 w-4 text-destructive" />
                    <AlertDescription className="text-destructive font-paragraph">
                      {error}
                    </AlertDescription>
                  </Alert>
                )}

                <div className="mt-8 flex justify-end">
                  <Button
                    size="lg"
                    onClick={handleSubmit}
                    disabled={!file || processing}
                    className="bg-accentmintgreen text-primary hover:bg-accentmintgreen/90 font-heading uppercase tracking-wider font-bold px-12 h-14 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {processing ? 'Processing...' : 'Analyze File'}
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* Instructions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-6"
            >
              <Card className="bg-primary border-0 p-6">
                <h3 className="font-heading text-xl font-bold text-primary-foreground uppercase mb-4 tracking-wide">
                  Supported Formats
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accentmintgreen mt-0.5 flex-shrink-0" />
                    <span className="font-paragraph text-sm text-primary-foreground/80">
                      CSV files (.csv)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accentmintgreen mt-0.5 flex-shrink-0" />
                    <span className="font-paragraph text-sm text-primary-foreground/80">
                      Text files (.txt)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accentmintgreen mt-0.5 flex-shrink-0" />
                    <span className="font-paragraph text-sm text-primary-foreground/80">
                      Maximum size: 10MB
                    </span>
                  </li>
                </ul>
              </Card>

              <Card className="bg-secondary border-0 p-6">
                <h3 className="font-heading text-xl font-bold text-primary-foreground uppercase mb-4 tracking-wide">
                  Detected Data Types
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                    <span className="font-paragraph text-sm text-primary-foreground/80">
                      Aadhaar Numbers
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                    <span className="font-paragraph text-sm text-primary-foreground/80">
                      PAN Numbers
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                    <span className="font-paragraph text-sm text-primary-foreground/80">
                      Credit Card Numbers
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                    <span className="font-paragraph text-sm text-primary-foreground/80">
                      Email Addresses
                    </span>
                  </li>
                </ul>
              </Card>

              <Card className="bg-primary border-0 p-6">
                <h3 className="font-heading text-xl font-bold text-primary-foreground uppercase mb-4 tracking-wide">
                  Security Notice
                </h3>
                <p className="font-paragraph text-sm text-primary-foreground/80 leading-relaxed">
                  All files are processed locally in your browser. No data is transmitted to external servers, ensuring complete privacy and security.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
