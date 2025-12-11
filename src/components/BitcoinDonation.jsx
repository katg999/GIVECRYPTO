import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

const BitcoinDonation = ({ onClose }) => {
  const [copied, setCopied] = useState(false);
  const bitcoinAddress = "bc1qnymvnkmep4dm6rlv6cc5wqwmxmwtyq7wxs3xdn";

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(bitcoinAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  const CopyIcon = () => (
    <svg className="w-4 h-4 md:w-5 md:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  );

  const CheckIcon = () => (
    <svg className="w-4 h-4 md:w-5 md:h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M5 13l4 4L19 7" />
    </svg>
  );

  const XMarkIcon = () => (
    <svg className="w-5 h-5 md:w-6 md:h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M6 18L18 6M6 6l12 12" />
    </svg>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start md:items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
      {/* Modal Container */}
      <div className="bg-white rounded-lg md:rounded-2xl shadow-lg md:shadow-2xl w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto my-4 md:my-0">
        
        {/* Header */}
        <div className="flex justify-between items-center p-4 md:p-6 border-b border-gray-200">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">Support Our Mission</h2>
          <button 
            onClick={onClose} 
            className="p-1.5 md:p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close"
          >
            <XMarkIcon />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 md:p-6">
          <p className="text-sm sm:text-base text-gray-600 text-center mb-4 md:mb-6">
            Scan the QR code or copy the address to donate Bitcoin.
          </p>

          {/* QR Code */}
          <div className="flex justify-center mb-4 md:mb-6">
            <div className="p-3 sm:p-4 bg-white border-2 border-gray-200 rounded-xl">
              <QRCodeCanvas 
                value={bitcoinAddress} 
                size={window.innerWidth < 640 ? 140 : 160}
                includeMargin
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Bitcoin Address */}
          <div className="bg-gray-50 rounded-lg p-3 sm:p-4 mb-4">
            <p className="text-xs sm:text-sm text-gray-600 mb-2 font-medium">Bitcoin Address</p>
            <div className="flex items-start sm:items-center justify-between gap-2">
              <code className="text-xs sm:text-sm font-mono text-gray-900 break-all flex-1">
                {bitcoinAddress}
              </code>
              <button
                onClick={copyToClipboard}
                className="shrink-0 ml-1 p-1.5 sm:p-2 hover:bg-gray-200 rounded-lg transition-colors min-w-[40px]"
                title="Copy address"
                aria-label={copied ? "Copied" : "Copy to clipboard"}
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>
            {copied && (
              <p className="text-xs text-green-500 mt-2 text-center animate-pulse">
                Copied to clipboard!
              </p>
            )}
          </div>

          {/* Support Note */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4 text-center">
            <p className="text-xs sm:text-sm text-green-800 leading-relaxed">
              Your donation helps NGOs across Africa adopt modern crypto-friendly financial tools.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 md:px-6 py-4 bg-gray-50 rounded-b-lg md:rounded-b-2xl">
          <button
            onClick={onClose}
            className="w-full bg-[#187B43] hover:bg-[#156B3A] text-white font-medium py-3 px-4 rounded-lg md:rounded-xl transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#187B43] focus:ring-offset-2"
          >
            Continue to Site
          </button>
        </div>

      </div>
    </div>
  );
};

export default BitcoinDonation;