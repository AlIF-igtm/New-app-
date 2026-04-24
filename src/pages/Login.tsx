import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import { motion } from 'motion/react';
import { Compass } from 'lucide-react';

export default function Login() {
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] aspect-square bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[40%] aspect-square bg-fuchsia-600/20 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="z-10 text-center space-y-8 max-w-md w-full"
      >
        <div className="flex flex-col items-center gap-4">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 border-2 border-dashed border-zinc-700 rounded-full flex items-center justify-center"
          >
            <Compass className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-6xl font-black tracking-tighter italic uppercase text-white">
            Connect<br /><span className="text-blue-500">Sphere</span>
          </h1>
          <p className="text-zinc-400 font-medium tracking-tight">
            The next generation of social connection.
          </p>
        </div>

        <div className="space-y-4 pt-8">
          <button 
            onClick={handleGoogleLogin}
            className="w-full bg-white text-black font-bold py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-zinc-200 transition-all active:scale-95 shadow-xl"
          >
            <img src="https://www.google.com/favicon.ico" alt="google" className="w-5 h-5" />
            Continue with Google
          </button>
          
          <div className="flex items-center gap-4 py-4">
            <div className="h-[1px] flex-1 bg-zinc-800" />
            <span className="text-xs uppercase font-bold tracking-widest text-zinc-600">Secure Access</span>
            <div className="h-[1px] flex-1 bg-zinc-800" />
          </div>

          <p className="text-[10px] text-zinc-500 max-w-xs mx-auto leading-relaxed uppercase tracking-tighter">
            By continuing, you agree to our <span className="text-white hover:underline cursor-pointer">Terms of Service</span> and <span className="text-white hover:underline cursor-pointer">Privacy Policy</span>. End-to-end encryption enabled for all transactions.
          </p>
        </div>
      </motion.div>

      {/* Floating UI concepts */}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute bottom-10 left-10 hidden lg:block"
      >
        <div className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-zinc-800 animate-pulse" />
             <div className="space-y-1">
               <div className="h-3 w-16 bg-zinc-800 rounded" />
               <div className="h-2 w-10 bg-zinc-800 rounded" />
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
