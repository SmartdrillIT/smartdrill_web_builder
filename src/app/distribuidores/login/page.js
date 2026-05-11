'use client';
import { useState } from 'react';
import { Cpu, Lock, User, ArrowRight, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { loginDistributor } from '../../../service/PrivateService';

export default function DistributorLogin() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await loginDistributor(formData);
      
      // Guardamos el token y el usuario
      localStorage.setItem('token', response.access_token);
      localStorage.setItem('user', JSON.stringify(response.user));
      
      // Redirigir al dashboard
      router.push('/distribuidores/reparaciones');
    } catch (err) {
      setError(err.message || 'Credenciales inválidas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#e4e4e7] dark:bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Fondo Decorativo */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 shadow-2xl relative z-10">
        <div className="h-1 w-full bg-gradient-to-r from-orange-600 via-orange-400 to-zinc-900" />
        
        <div className="p-8">
          <div className="flex justify-center mb-6">
             <div className="h-12 w-12 bg-zinc-900 text-orange-500 flex items-center justify-center border border-zinc-700">
                <Cpu size={24} />
             </div>
          </div>
          
          <h2 className="text-center font-bold text-2xl text-zinc-900 dark:text-white mb-2">
            ACCESS_PORTAL
          </h2>
          <p className="text-center text-xs text-zinc-500 tracking-widest mb-8">
            DISTRIBUTOR AUTHORIZATION REQUIRED
          </p>

          {error && (
            <p className="bg-red-500/10 border border-red-500 text-red-500 text-xs p-3 mb-4 text-center">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="group relative">
              <div className="absolute left-3 top-3 text-zinc-400 group-focus-within:text-orange-500 transition-colors">
                <User size={18} />
              </div>
              <input 
                required
                type="text" 
                placeholder="USERNAME / ID"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
                className="w-full bg-zinc-100 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-orange-500 text-zinc-900 dark:text-zinc-100 transition-all"
              />
            </div>

            <div className="group relative">
              <div className="absolute left-3 top-3 text-zinc-400 group-focus-within:text-orange-500 transition-colors">
                <Lock size={18} />
              </div>
              <input 
                required
                type="password" 
                placeholder="PASSWORD"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full bg-zinc-100 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-orange-500 text-zinc-900 dark:text-zinc-100 transition-all"
              />
            </div>

            <button 
              disabled={loading}
              className="w-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 py-3 font-bold hover:bg-orange-600 hover:text-white transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : (
                <>
                  <span>INITIATE SESSION</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center border-t border-zinc-200 dark:border-zinc-800 pt-4">
            <Link href="/distribuidores/registro" className="text-xs text-zinc-500 hover:text-orange-500 transition-colors">
              NO ACCOUNT? REQUEST ACCESS // REGISTRO
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}