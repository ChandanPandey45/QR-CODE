"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Download, QrCode, Link, Type } from "lucide-react";

export default function QRCodeGenerator() {
  const [inputText, setInputText] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [qrSize, setQrSize] = useState([200]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Generate QR code using QR Server API
  const generateQRCode = (text: string, size = 200) => {
    if (!text.trim()) {
      setQrCodeUrl("");
      return;
    }
    const encodedText = encodeURIComponent(text);
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodedText}&format=png&margin=10`;
    setQrCodeUrl(url);
  };

  // Auto-generate QR code when input changes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      generateQRCode(inputText, qrSize[0]);
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [inputText, qrSize]);

  // Download QR code
  const downloadQRCode = async () => {
    if (!qrCodeUrl) return;
    try {
      const response = await fetch(qrCodeUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "qrcode.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading QR code:", error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-6 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <QrCode className="h-8 w-8" />
            <h1 className="text-3xl font-bold font-sans">{"QR Code Generator"}</h1>
          </div>
          <p className="text-primary-foreground/80 mt-2 text-balance">
            {"Generate QR codes instantly for URLs, text, and more"}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto py-12 px-4">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-sans">
                <Type className="h-5 w-5" />
                {"Enter Your Content"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="qr-input" className="text-sm font-medium">
                  {"Text or URL"}
                </Label>
                <Input
                  id="qr-input"
                  type="text"
                  placeholder="Enter text, URL, or any content..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="bg-input border-border text-lg py-3"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-medium">
                  {"QR Code Size: "}
                  {qrSize[0]}
                  {"px"}
                </Label>
                <Slider value={qrSize} onValueChange={setQrSize} max={400} min={100} step={50} className="w-full" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{"100px"}</span>
                  <span>{"400px"}</span>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  onClick={() => generateQRCode(inputText, qrSize[0])}
                  className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-medium py-3"
                  disabled={!inputText.trim()}
                >
                  <QrCode className="mr-2 h-4 w-4" />
                  {"Generate QR Code"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* QR Code Display Section */}
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-sans">
                <QrCode className="h-5 w-5" />
                {"Your QR Code"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center space-y-6">
                {qrCodeUrl ? (
                  <>
                    <div className="bg-white p-6 rounded-lg shadow-sm border">
                      <img
                        src={qrCodeUrl || "/placeholder.svg"}
                        alt="Generated QR Code"
                        className="max-w-full h-auto"
                        style={{ width: qrSize[0], height: qrSize[0] }}
                      />
                    </div>
                    <Button
                      onClick={downloadQRCode}
                      className="bg-accent hover:bg-accent/90 text-accent-foreground font-medium"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      {"Download QR Code"}
                    </Button>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="bg-muted rounded-lg p-8 mb-4">
                      <QrCode className="h-16 w-16 text-muted-foreground mx-auto" />
                    </div>
                    <p className="text-muted-foreground text-balance">
                      {"Enter some text or a URL above to generate your QR code"}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-8 font-sans text-balance">
            {"Why Use Our QR Code Generator?"}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-card text-center">
              <CardContent className="pt-6">
                <div className="bg-red/10 rounded-full p-3 w-fit mx-auto mb-4">
                  <QrCode className="h-6 w-6 text-red" />
                </div>
                <h3 className="font-semibold mb-2">{"Instant Generation"}</h3>
                <p className="text-sm text-muted-foreground text-pretty">
                  {"Generate QR codes instantly as you type with real-time preview"}
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card text-center">
              <CardContent className="pt-6">
                <div className="bg-red/10 rounded-full p-3 w-fit mx-auto mb-4">
                  <Download className="h-6 w-6 text-red" />
                </div>
                <h3 className="font-semibold mb-2">{"Easy Download"}</h3>
                <p className="text-sm text-muted-foreground text-pretty">
                  {"Download your QR codes as high-quality PNG images"}
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card text-center">
              <CardContent className="pt-6">
                <div className="bg-red/10 rounded-full p-3 w-fit mx-auto mb-4">
                  <Link className="h-6 w-6 text-red" />
                </div>
                <h3 className="font-semibold mb-2">{"Any Content"}</h3>
                <p className="text-sm text-muted-foreground text-pretty ">
                  {"Create QR codes for URLs, text, contact info, and more"}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8 px-4 mt-16">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-primary-foreground/80">
            {"© 2025 QR Code Generator. Create QR codes instantly and for free."}
          </p>
        </div>
      </footer>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
