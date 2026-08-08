"use client";
import React from 'react';

import { useState } from 'react';
import { FileUpload, UploadSuccess, UploadError } from '@/components/FileUpload';
import { CheckoutModal } from '@/components/CheckoutModal';
import {
  Shield,
  Zap,
  FileCheck,
  TrendingUp,
  Clock,
  Award,
  ArrowRight,
} from 'lucide-react';

interface UploadResult {
  claimId: string;
  denialCode: string;
  ocrText: string;
  confidence: number;
}

export default function HomePage() {
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const [uploadError, setUploadError] = useState<string>('');
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleUploadComplete = (data: UploadResult) => {
    setUploadResult(data);
    setUploadError('');
  };

  const handleError = (error: string) => {
    setUploadError(error);
    setUploadResult(null);
  };

  const handlePaymentSuccess = (tier: number) => {
    setPaymentSuccess(true);
    setShowCheckout(false);
  };

  return (
    <div>
<TestClaudeButton/>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-emerald-600/20 border border-emerald-500/30 rounded-full px-4 py-2 mb-6">
              <Shield className="h-4 w-4 text-emerald-400" />
              <span className="text-sm text-emerald-300 font-medium">
                HIPAA Compliant &bull; AI-Powered
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Fight Unfair Medical Bill
              <span className="text-emerald-400"> Denials</span> with AI
            </h1>
            <p className="mt-6 text-lg md:text-xl text-navy-200 max-w-2xl mx-auto">
              Upload your denied medical bill. Our AI analyzes the denial code and
              drafts a legally compliant appeal letter in minutes — not weeks.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href="#upload" className="btn-primary text-lg px-8 py-4 flex items-center space-x-2">
                <span>Upload Your Bill</span>
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-navy-300">
              <span className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>Results in 60 seconds</span>
              </span>
              <span className="flex items-center space-x-1">
                <Award className="h-4 w-4" />
                <span>87% appeal success rate</span>
              </span>
              <span className="flex items-center space-x-1">
                <TrendingUp className="h-4 w-4" />
                <span>$2,400 avg. savings</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-navy-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-navy-900 mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <FileCheck className="h-8 w-8 text-emerald-600" />,
                title: '1. Upload Your Bill',
                description:
                  'Drag and drop your medical bill or denial letter. Our AI handles blurry scans and handwriting.',
              },
              {
                icon: <Zap className="h-8 w-8 text-emerald-600" />,
                title: '2. AI Analyzes',
                description:
                  'Advanced OCR identifies the denial code and extracts key billing information in seconds.',
              },
              {
                icon: <Shield className="h-8 w-8 text-emerald-600" />,
                title: '3. Get Your Appeal',
                description:
                  'Receive a professionally drafted legal appeal letter ready to send to your insurance company.',
              },
            ].map((step, i) => (
              <div key={i} className="card text-center">
                <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{step.title}</h3>
                <p className="text-navy-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section id="upload" className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-navy-900">
              Upload Your Medical Bill
            </h2>
            <p className="mt-3 text-navy-600 max-w-xl mx-auto">
              Our medical-grade OCR can read even the blurriest doctor handwriting.
              Your data is encrypted and HIPAA compliant.
            </p>
          </div>

          {paymentSuccess ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 max-w-2xl mx-auto text-center">
              <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-emerald-800">Payment Successful!</h3>
              <p className="text-emerald-700 mt-2">
                Your appeal letter is being generated. Check your dashboard for updates.
              </p>
              <a href="/dashboard" className="btn-primary inline-block mt-6">
                Go to Dashboard
              </a>
            </div>
          ) : (
            <>
              {!uploadResult && !uploadError && (
                <FileUpload
                  onUploadComplete={handleUploadComplete}
                  onError={handleError}
                />
              )}

              {uploadResult && (
                <div className="space-y-6">
                  <UploadSuccess
                    denialCode={uploadResult.denialCode}
                    confidence={uploadResult.confidence}
                  />
                  <div className="text-center">
                    <button
                      onClick={() => setShowCheckout(true)}
                      className="btn-primary text-lg px-8 py-4"
                    >
                      Generate My Appeal Letter
                    </button>
                  </div>
                </div>
              )}

              {uploadError && (
                <div className="space-y-6">
                  <UploadError message={uploadError} />
                  <div className="text-center">
                    <button
                      onClick={() => {
                        setUploadError('');
                        setUploadResult(null);
                      }}
                      className="btn-secondary"
                    >
                      Try Again
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-navy-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-navy-900 mb-12">
            Trusted by Thousands
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  'MedAdvocate saved me $3,200 on a denied ER visit. The appeal letter was professional and worked on the first try.',
                name: 'Sarah M.',
                location: 'Austin, TX',
              },
              {
                quote:
                  'I was overwhelmed by my insurance denial. Within minutes, I had a legal appeal ready to send. Incredible service.',
                name: 'James R.',
                location: 'Denver, CO',
              },
              {
                quote:
                  "The USPS certified mailing option was perfect. I didn't have to do anything — they handled it all.",
                name: 'Maria L.',
                location: 'Miami, FL',
              },
            ].map((testimonial, i) => (
              <div key={i} className="card">
                <p className="text-navy-700 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="mt-4 pt-4 border-t border-navy-100">
                  <p className="font-semibold text-navy-900">{testimonial.name}</p>
                  <p className="text-sm text-navy-500">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        claimId={uploadResult?.claimId || ''}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
}

function TestClaudeButton() {
  const [userName, setUserName] = React.useState("");
  const [insuranceName, setInsuranceName] = React.useState("");
  const [denialReason, setDenialReason] = React.useState("");
  
  const [letterHtml, setLetterHtml] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePaymentAndGenerete = async () => {
    const isLoaded = await loadRazorpay();
    if (!isLoaded) {
      alert("Failed to load payment gateway. Please check your internet connection.");
      return;
    }

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, 
      amount: 49900, 
      currency: "INR",
      name: "MedAdvocate Premium",
      description: "AI-Powered Medical Appeal Generation",
      handler: async function (response) {
        setLoading(true);
        try {
          const apiResponse = await fetch('/api/generate-appeal', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userName, insuranceName, denialReason })
          });

          const data = await apiResponse.json();
          if (data.success) {
            setLetterHtml(data.letterHtml);
          } else {
            alert("Error: " + data.error);
          }
        } catch (error) {
          alert("Failed to connect to the backend.");
        } finally {
          setLoading(false);
        }
      },
      prefill: {
        name: userName,
      },
      theme: {
        color: "#2563eb",
      },
    };

    // @ts-ignore
    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  const downloadPDF = () => {
    const letterContent = document.getElementById('letter-content')?.innerHTML;
    if (!letterContent) return;

    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    document.body.appendChild(iframe);
    
    iframe.contentDocument?.write(`
      <html>
        <head>
          <title>Appeal Letter</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; color: black; line-height: 1.6; }
            .whitespace-pre-wrap { white-space: pre-wrap; }
            h2 { font-size: 24px; font-weight: bold; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; margin-bottom: 20px; }
          </style>
        </head>
        <body>
          ${letterContent}
        </body>
      </html>
    `);
    
    iframe.contentDocument?.close();
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-3xl mx-auto my-8 print:block">
      
      <div className="w-full p-8 border border-gray-200 rounded-xl bg-white shadow-sm text-left text-black flex flex-col gap-4 print:hidden">
        <h2 className="text-xl font-bold border-b pb-2 text-gray-800">Case Details</h2>
        <input 
          type="text" 
          placeholder="Patient Name (e.g., John Doe)" 
          value={userName} 
          onChange={(e) => setUserName(e.target.value)}
          className="p-3 border border-gray-300 rounded-lg w-full bg-white text-black"
        />
        <input 
          type="text" 
          placeholder="Insurance Company (e.g., UnitedHealthcare)" 
          value={insuranceName} 
          onChange={(e) => setInsuranceName(e.target.value)}
          className="p-3 border border-gray-300 rounded-lg w-full bg-white text-black"
        />
        <textarea 
          placeholder="Why was the claim denied? (e.g., Deemed not medically necessary)" 
          value={denialReason} 
          onChange={(e) => setDenialReason(e.target.value)}
          className="p-3 border border-gray-300 rounded-lg w-full min-h-[100px] bg-white text-black"
        />
      </div>

      <button 
        onClick={handlePaymentAndGenerete} 
        disabled={loading || !userName || !insuranceName || !denialReason}
        className="px-8 py-4 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 disabled:opacity-50 w-full transition-all print:hidden"
      >
        {loading ? "Processing Payment & Generating..." : "GENERATE APPEAL"}
      </button>

      {letterHtml && (
        <div className="w-full flex flex-col gap-4">
          <div id="letter-content" className="w-full p-8 border border-gray-200 rounded-xl bg-white shadow-lg text-left text-black">
            <h2 className="text-2xl font-bold mb-4 border-b pb-2 text-gray-800">Appeal Letter for Denied Claim</h2>
            <div 
              className="prose max-w-none whitespace-pre-wrap"
              dangerouslySetInnerHTML={{ __html: letterHtml }} 
            />
          </div>
          
          <button 
            onClick={downloadPDF}
            className="px-8 py-4 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 w-full transition-all print:hidden"
          >
            DOWNLOAD AS PDF
          </button>
        </div>
      )}
    </div>
  );
}