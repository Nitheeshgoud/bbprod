import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, ArrowLeft, RefreshCw } from 'lucide-react';

interface OTPVerificationProps {
  phoneNumber: string;
  purpose: 'login' | 'signup';
  username?: string;
  role?: string;
  onVerificationSuccess: (data: any) => void;
  onBack: () => void;
  onResendOTP: () => void;
}

const OTPVerification = ({
  phoneNumber,
  purpose,
  username,
  role,
  onVerificationSuccess,
  onBack,
  onResendOTP
}: OTPVerificationProps) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Countdown timer
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  // Format time display
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle OTP input change
  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return; // Prevent multiple characters
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all fields are filled
    if (newOtp.every(digit => digit !== '') && !isVerifying) {
      handleVerifyOTP(newOtp.join(''));
    }
  };

  // Handle backspace
  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle paste
  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newOtp = [...otp];
    
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }
    
    setOtp(newOtp);
    
    if (pastedData.length === 6) {
      handleVerifyOTP(pastedData);
    }
  };

  // Verify OTP
  const handleVerifyOTP = async (otpCode: string) => {
    setIsVerifying(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5050/api/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phoneNumber,
          otp: otpCode,
          purpose,
          username,
          role
        }),
      });

      const data = await response.json();

      if (response.ok) {
        onVerificationSuccess(data);
      } else {
        setError(data.error || 'Invalid OTP');
        // Clear OTP on error
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    } catch (error) {
      setError('Network error. Please try again.');
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } finally {
      setIsVerifying(false);
    }
  };

  // Resend OTP
  const handleResendOTP = async () => {
    setCanResend(false);
    setTimeLeft(300);
    setError('');
    setOtp(['', '', '', '', '', '']);
    await onResendOTP();
    inputRefs.current[0]?.focus();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="w-full max-w-md p-8 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <button
            onClick={onBack}
            className="absolute top-4 left-4 p-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📱</span>
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-2">
            Verify Your Phone
          </h2>
          
          <p className="text-gray-300 text-sm">
            We've sent a 6-digit code to
          </p>
          <p className="text-white font-semibold">
            {phoneNumber}
          </p>
        </div>

        {/* OTP Input */}
        <div className="mb-6">
          <div className="flex justify-center space-x-3 mb-4">
            {otp.map((digit, index) => (
              <Input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={index === 0 ? handlePaste : undefined}
                className="w-12 h-12 text-center text-xl font-bold bg-white/10 border-white/20 text-white focus:border-blue-400 focus:ring-blue-400"
                disabled={isVerifying}
              />
            ))}
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center mb-4">
              {error}
            </p>
          )}
        </div>

        {/* Timer and Resend */}
        <div className="text-center mb-6">
          {!canResend ? (
            <p className="text-gray-300 text-sm">
              Code expires in <span className="font-semibold text-white">{formatTime(timeLeft)}</span>
            </p>
          ) : (
            <button
              onClick={handleResendOTP}
              className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center justify-center mx-auto transition-colors"
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              Resend Code
            </button>
          )}
        </div>

        {/* Verify Button */}
        <Button
          onClick={() => handleVerifyOTP(otp.join(''))}
          disabled={otp.some(digit => !digit) || isVerifying}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {isVerifying ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Verifying...
            </>
          ) : (
            'Verify Code'
          )}
        </Button>

        {/* Help Text */}
        <p className="text-gray-400 text-xs text-center mt-4">
          Didn't receive the code? Check your messages or try resending.
        </p>
      </div>
    </div>
  );
};

export default OTPVerification;
