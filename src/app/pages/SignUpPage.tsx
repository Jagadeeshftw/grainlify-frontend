import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, UserRole } from '../contexts/AuthContext';
import { useTheme } from '../../shared/contexts/ThemeContext';
import { ArrowLeft, Github } from 'lucide-react';

export function SignUpPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { theme } = useTheme();
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);

  const handleGitHubSignUp = () => {
    if (selectedRole) {
      // In a real app, this would redirect to GitHub OAuth
      login(selectedRole);
      navigate('/dashboard');
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center px-6 py-12 relative overflow-hidden transition-colors ${
      theme === 'dark'
        ? 'bg-gradient-to-br from-[#1a1512] via-[#231c17] to-[#2d241d]'
        : 'bg-gradient-to-br from-[#e8dfd0] via-[#d4c5b0] to-[#c9b89a]'
    }`}>
      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#c9983a]/30 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#d4af37]/20 blur-3xl animate-pulse" />

      {/* Back Button */}
      <Link
        to="/"
        className={`absolute top-6 left-6 flex items-center space-x-2 hover:text-[#c9983a] transition-colors font-medium ${
          theme === 'dark' ? 'text-[#d4c5b0]' : 'text-[#7a6b5a]'
        }`}
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Home</span>
      </Link>

      {/* Sign Up Form */}
      <div className="relative z-10 w-full max-w-md">
        <div className={`backdrop-blur-[40px] border rounded-[28px] p-8 shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-colors ${
          theme === 'dark'
            ? 'bg-white/[0.08] border-white/15'
            : 'bg-white/[0.15] border-white/25'
        }`}>
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center space-x-3 justify-center mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#c9983a] to-[#d4af37] shadow-[0_2px_8px_rgba(201,152,58,0.4)]" />
              <span className={`text-2xl font-semibold transition-colors ${
                theme === 'dark' ? 'text-[#f5efe5]' : 'text-[#2d2820]'
              }`}>Grainlify</span>
            </div>
            <h2 className={`text-3xl font-bold mb-2 transition-colors ${
              theme === 'dark' ? 'text-[#f5efe5]' : 'text-[#2d2820]'
            }`}>Get Started</h2>
            <p className={`transition-colors ${
              theme === 'dark' ? 'text-[#d4c5b0]' : 'text-[#7a6b5a]'
            }`}>Create your account with GitHub</p>
          </div>

          {/* Role Selection */}
          {!selectedRole && (
            <div className="space-y-4 mb-8">
              <p className={`text-center mb-4 font-medium transition-colors ${
                theme === 'dark' ? 'text-[#f5efe5]' : 'text-[#2d2820]'
              }`}>I want to join as a...</p>
              <button
                onClick={() => setSelectedRole('contributor')}
                className={`w-full backdrop-blur-[25px] border rounded-[16px] p-6 transition-all text-left group ${
                  theme === 'dark'
                    ? 'bg-white/[0.06] border-white/10 hover:bg-white/[0.1] hover:border-[#c9983a]/40'
                    : 'bg-white/[0.12] border-white/20 hover:bg-white/[0.18] hover:border-[#c9983a]/40'
                } hover:shadow-[0_8px_24px_rgba(201,152,58,0.15)]`}
              >
                <h3 className={`text-xl font-semibold mb-2 group-hover:text-[#c9983a] transition-colors ${
                  theme === 'dark' ? 'text-[#f5efe5]' : 'text-[#2d2820]'
                }`}>Contributor</h3>
                <p className={`text-sm transition-colors ${
                  theme === 'dark' ? 'text-[#d4c5b0]' : 'text-[#7a6b5a]'
                }`}>
                  Contribute to open-source projects and earn rewards
                </p>
              </button>
              <button
                onClick={() => setSelectedRole('maintainer')}
                className={`w-full backdrop-blur-[25px] border rounded-[16px] p-6 transition-all text-left group ${
                  theme === 'dark'
                    ? 'bg-white/[0.06] border-white/10 hover:bg-white/[0.1] hover:border-[#c9983a]/40'
                    : 'bg-white/[0.12] border-white/20 hover:bg-white/[0.18] hover:border-[#c9983a]/40'
                } hover:shadow-[0_8px_24px_rgba(201,152,58,0.15)]`}
              >
                <h3 className={`text-xl font-semibold mb-2 group-hover:text-[#c9983a] transition-colors ${
                  theme === 'dark' ? 'text-[#f5efe5]' : 'text-[#2d2820]'
                }`}>Maintainer</h3>
                <p className={`text-sm transition-colors ${
                  theme === 'dark' ? 'text-[#d4c5b0]' : 'text-[#7a6b5a]'
                }`}>
                  Find talented contributors for your projects
                </p>
              </button>
              <button
                onClick={() => setSelectedRole('admin')}
                className={`w-full backdrop-blur-[25px] border rounded-[16px] p-6 transition-all text-left group ${
                  theme === 'dark'
                    ? 'bg-white/[0.06] border-white/10 hover:bg-white/[0.1] hover:border-[#c9983a]/40'
                    : 'bg-white/[0.12] border-white/20 hover:bg-white/[0.18] hover:border-[#c9983a]/40'
                } hover:shadow-[0_8px_24px_rgba(201,152,58,0.15)]`}
              >
                <h3 className={`text-xl font-semibold mb-2 group-hover:text-[#c9983a] transition-colors ${
                  theme === 'dark' ? 'text-[#f5efe5]' : 'text-[#2d2820]'
                }`}>Admin</h3>
                <p className={`text-sm transition-colors ${
                  theme === 'dark' ? 'text-[#d4c5b0]' : 'text-[#7a6b5a]'
                }`}>
                  Platform administration and ecosystem management
                </p>
              </button>
            </div>
          )}

          {/* GitHub Sign Up */}
          {selectedRole && (
            <div className="space-y-6">
              <div className={`backdrop-blur-[25px] border border-[#c9983a]/30 rounded-[12px] p-4 mb-6 ${
                theme === 'dark' ? 'bg-[#c9983a]/15' : 'bg-[#c9983a]/10'
              }`}>
                <p className={`text-sm text-center transition-colors ${
                  theme === 'dark' ? 'text-[#f5efe5]' : 'text-[#2d2820]'
                }`}>
                  Joining as: <span className="font-semibold capitalize">{selectedRole}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedRole(null)}
                    className="ml-2 text-[#c9983a] hover:text-[#d4af37] underline font-medium"
                  >
                    Change
                  </button>
                </p>
              </div>

              <button
                onClick={handleGitHubSignUp}
                className="w-full py-4 rounded-[12px] bg-[#24292e] hover:bg-[#1b1f23] text-white font-medium transition-all flex items-center justify-center space-x-3 border border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
              >
                <Github className="w-6 h-6" />
                <span>Sign up with GitHub</span>
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/20"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className={`px-4 bg-transparent transition-colors ${
                    theme === 'dark' ? 'text-[#d4c5b0]' : 'text-[#7a6b5a]'
                  }`}>
                    Secure authentication via GitHub OAuth
                  </span>
                </div>
              </div>

              <div className={`backdrop-blur-[25px] border rounded-[12px] p-4 space-y-3 transition-colors ${
                theme === 'dark'
                  ? 'bg-white/[0.06] border-white/10'
                  : 'bg-white/[0.12] border-white/20'
              }`}>
                <p className={`text-xs transition-colors ${
                  theme === 'dark' ? 'text-[#d4c5b0]' : 'text-[#7a6b5a]'
                }`}>
                  <strong className={`transition-colors ${
                    theme === 'dark' ? 'text-[#f5efe5]' : 'text-[#2d2820]'
                  }`}>What we'll access:</strong>
                </p>
                <ul className={`text-xs space-y-1 list-disc list-inside transition-colors ${
                  theme === 'dark' ? 'text-[#d4c5b0]' : 'text-[#7a6b5a]'
                }`}>
                  <li>Your public profile information</li>
                  <li>Your public repositories and contributions</li>
                  <li>Your GitHub activity for matching projects</li>
                </ul>
                <p className={`text-xs italic mt-2 transition-colors ${
                  theme === 'dark' ? 'text-[#d4c5b0]' : 'text-[#7a6b5a]'
                }`}>
                  We never access private repositories without your explicit permission.
                </p>
              </div>

              <div className="text-center">
                <p className={`text-xs transition-colors ${
                  theme === 'dark' ? 'text-[#d4c5b0]' : 'text-[#7a6b5a]'
                }`}>
                  By continuing, you agree to our{' '}
                  <a href="#" className="text-[#c9983a] hover:text-[#d4af37] underline font-medium">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-[#c9983a] hover:text-[#d4af37] underline font-medium">
                    Privacy Policy
                  </a>
                </p>
              </div>
            </div>
          )}

          {/* Sign In Link */}
          <p className={`text-center mt-6 transition-colors ${
            theme === 'dark' ? 'text-[#d4c5b0]' : 'text-[#7a6b5a]'
          }`}>
            Already have an account?{' '}
            <Link to="/signin" className="text-[#c9983a] hover:text-[#d4af37] font-medium">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}