import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, AlertTriangle, CheckCircle2, Shield, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface Detection {
  type: string;
  value: string;
  line: number;
  position: number;
}

interface ResultsData {
  fileName: string;
  fileSize: number;
  detections: Detection[];
  maskedContent: string;
  uploadDate: string;
}

export default function ResultsPage() {
  const navigate = useNavigate();
  const [results, setResults] = useState<ResultsData | null>(null);

  useEffect(() => {
    const storedResults = sessionStorage.getItem('detectionResults');
    if (!storedResults) {
      navigate('/upload');
      return;
    }
    setResults(JSON.parse(storedResults));
  }, [navigate]);

  const handleDownload = () => {
    if (!results) return;

    const blob = new Blob([results.maskedContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `masked_${results.fileName}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadReport = () => {
    if (!results) return;

    const reportContent = `
DETECTION REPORT
================

File Name: ${results.fileName}
File Size: ${(results.fileSize / 1024).toFixed(2)} KB
Scan Date: ${new Date(results.uploadDate).toLocaleString()}

SUMMARY
-------
Total Detections: ${results.detections.length}

By Type:
${Object.entries(
  results.detections.reduce((acc, d) => {
    acc[d.type] = (acc[d.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>)
)
  .map(([type, count]) => `- ${type}: ${count}`)
  .join('\n')}

DETAILED DETECTIONS
-------------------
${results.detections
  .map(
    (d, i) =>
      `${i + 1}. Type: ${d.type}
   Value: ${d.value}
   Line: ${d.line}
   Position: ${d.position}`
  )
  .join('\n\n')}
`;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `report_${results.fileName.replace(/\.[^/.]+$/, '')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!results) {
    return null;
  }

  const detectionsByType = results.detections.reduce((acc, d) => {
    acc[d.type] = (acc[d.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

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
            <Button
              variant="ghost"
              onClick={() => navigate('/upload')}
              className="text-primary-foreground hover:text-accentmintgreen mb-6 -ml-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Upload
            </Button>
            
            <h1 className="font-heading text-5xl lg:text-6xl font-black text-primary-foreground uppercase mb-6">
              Detection Results
            </h1>
            <p className="font-paragraph text-lg text-primary-foreground/80 max-w-3xl">
              Analysis complete for {results.fileName}
            </p>
          </motion.div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="bg-secondary border-0 p-6">
                <FileText className="w-8 h-8 text-accentmintgreen mb-4" />
                <div className="font-heading text-3xl font-black text-primary-foreground mb-2">
                  {results.detections.length}
                </div>
                <div className="font-paragraph text-sm text-primary-foreground/70 uppercase tracking-wider">
                  Total Detections
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="bg-primary border-0 p-6">
                <Shield className="w-8 h-8 text-accentmintgreen mb-4" />
                <div className="font-heading text-3xl font-black text-primary-foreground mb-2">
                  {Object.keys(detectionsByType).length}
                </div>
                <div className="font-paragraph text-sm text-primary-foreground/70 uppercase tracking-wider">
                  Data Types Found
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="bg-secondary border-0 p-6">
                <CheckCircle2 className="w-8 h-8 text-accentmintgreen mb-4" />
                <div className="font-heading text-3xl font-black text-primary-foreground mb-2">
                  {(results.fileSize / 1024).toFixed(1)}
                </div>
                <div className="font-paragraph text-sm text-primary-foreground/70 uppercase tracking-wider">
                  File Size (KB)
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="bg-primary border-0 p-6">
                <AlertTriangle className="w-8 h-8 text-accentmintgreen mb-4" />
                <div className="font-heading text-3xl font-black text-primary-foreground mb-2">
                  100%
                </div>
                <div className="font-paragraph text-sm text-primary-foreground/70 uppercase tracking-wider">
                  Data Masked
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <Button
              size="lg"
              onClick={handleDownload}
              className="bg-accentmintgreen text-primary hover:bg-accentmintgreen/90 font-heading uppercase tracking-wider font-bold px-8 h-14"
            >
              <Download className="w-5 h-5 mr-2" />
              Download Masked File
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleDownloadReport}
              className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-heading uppercase tracking-wider font-bold px-8 h-14"
            >
              <FileText className="w-5 h-5 mr-2" />
              Download Report
            </Button>
          </motion.div>

          {results.detections.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Alert className="bg-secondary border-0">
                <CheckCircle2 className="h-5 w-5 text-accentmintgreen" />
                <AlertDescription className="text-primary-foreground font-paragraph text-base">
                  No sensitive information detected in this file. Your data appears to be clean.
                </AlertDescription>
              </Alert>
            </motion.div>
          ) : (
            <>
              {/* Detection Summary by Type */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="mb-12"
              >
                <Card className="bg-secondary border-0 p-8">
                  <h2 className="font-heading text-3xl font-black text-primary-foreground uppercase mb-6">
                    Detection Summary
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {Object.entries(detectionsByType).map(([type, count], index) => (
                      <div key={type} className="bg-primary/30 p-6 rounded-lg">
                        <div className="font-heading text-4xl font-black text-accentmintgreen mb-2">
                          {count}
                        </div>
                        <div className="font-paragraph text-sm text-primary-foreground/80 uppercase tracking-wider">
                          {type}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>

              {/* Detailed Detection Table */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <Card className="bg-primary border-0 p-8">
                  <h2 className="font-heading text-3xl font-black text-primary-foreground uppercase mb-6">
                    Detailed Detections
                  </h2>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-primary-foreground/20 hover:bg-transparent">
                          <TableHead className="font-heading text-sm font-bold text-primary-foreground uppercase tracking-wider">
                            #
                          </TableHead>
                          <TableHead className="font-heading text-sm font-bold text-primary-foreground uppercase tracking-wider">
                            Type
                          </TableHead>
                          <TableHead className="font-heading text-sm font-bold text-primary-foreground uppercase tracking-wider">
                            Detected Value
                          </TableHead>
                          <TableHead className="font-heading text-sm font-bold text-primary-foreground uppercase tracking-wider">
                            Line
                          </TableHead>
                          <TableHead className="font-heading text-sm font-bold text-primary-foreground uppercase tracking-wider">
                            Position
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {results.detections.map((detection, index) => (
                          <TableRow key={index} className="border-primary-foreground/10 hover:bg-secondary/30">
                            <TableCell className="font-paragraph text-sm text-primary-foreground/80">
                              {index + 1}
                            </TableCell>
                            <TableCell className="font-paragraph text-sm text-primary-foreground/80">
                              <span className="inline-flex items-center gap-2 bg-accentmintgreen/20 text-accentmintgreen px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                {detection.type}
                              </span>
                            </TableCell>
                            <TableCell className="font-paragraph text-sm text-primary-foreground/80 font-mono">
                              {detection.value}
                            </TableCell>
                            <TableCell className="font-paragraph text-sm text-primary-foreground/80">
                              {detection.line}
                            </TableCell>
                            <TableCell className="font-paragraph text-sm text-primary-foreground/80">
                              {detection.position}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </Card>
              </motion.div>
            </>
          )}

          {/* Security Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12"
          >
            <Alert className="bg-secondary border-0">
              <Shield className="h-5 w-5 text-accentmintgreen" />
              <AlertDescription className="text-primary-foreground font-paragraph">
                All processing was performed locally in your browser. No data was transmitted to external servers.
              </AlertDescription>
            </Alert>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
