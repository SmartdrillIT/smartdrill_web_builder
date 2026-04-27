'use client';
import { useState } from 'react';
import { User, Mail, Phone, Lock, ArrowRight, Loader2, Cpu } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { registerDistributor } from '../../../service/PrivateService';

export default function DistributorRegister() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validación básica de contraseñas en el cliente
    if (formData.password !== formData.password_confirmation) {
      setError('Las contraseñas no coinciden');
      setLoading(false);
      return;
    }

    try {
      const response = await registerDistributor(formData);
      
      // Guardamos el token que devuelve Laravel
      localStorage.setItem('token', response.access_token);
      localStorage.setItem('user', JSON.stringify(response.user));
      
      // Redirigir al dashboard tras registro exitoso
      router.push('/distribuidores/reparaciones');
    } catch (err) {
      // Si Laravel devuelve errores de validación, aquí se capturan
      setError(err.message || 'Error al crear la cuenta. Intente de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-[#e4e4e7] dark:bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Fondo Decorativo */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="w-full max-w-lg bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 shadow-2xl relative z-10">
        <div className="h-1 w-full bg-gradient-to-r from-purple-600 via-purple-400 to-zinc-900" />
        
        <div className="p-8">
          <div className="flex justify-center mb-6">
             <div className="h-12 w-12 bg-zinc-900 text-purple-500 flex items-center justify-center border border-zinc-700">
                <Cpu size={24} />
             </div>
          </div>
          
          <h2 className="text-center font-bold text-2xl text-zinc-900 dark:text-white mb-2">NEW_DISTRIBUTOR</h2>
          <p className="text-center text-xs text-zinc-500 tracking-widest mb-8">CREATE YOUR ACCESS CREDENTIALS</p>

          {error && (
            <p className="bg-red-500/10 border border-red-500 text-red-500 text-xs p-3 mb-4 text-center">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Nombre Completo */}
              <div className="md:col-span-2 group relative">
                <div className="absolute left-3 top-3 text-zinc-400 group-focus-within:text-purple-500 transition-colors">
                  <User size={18} />
                </div>
                <input 
                  required
                  name="name"
                  type="text" 
                  placeholder="FULL NAME"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-zinc-100 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-purple-500 text-zinc-900 dark:text-zinc-100 transition-all"
                />
              </div>

              {/* Username */}
              <div className="group relative">
                <input 
                  required
                  name="username"
                  type="text" 
                  placeholder="USERNAME"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full bg-zinc-100 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 py-3 px-4 text-sm focus:outline-none focus:border-purple-500 text-zinc-900 dark:text-zinc-100 transition-all"
                />
              </div>

              {/* Teléfono */}
              <div className="group relative">
                <div className="absolute left-3 top-3 text-zinc-400">
                  <Phone size={18} />
                </div>
                <input 
                  name="phone"
                  type="text" 
                  placeholder="PHONE"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-zinc-100 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 py-3 pl-10 px-4 text-sm focus:outline-none focus:border-purple-500 text-zinc-900 dark:text-zinc-100 transition-all"
                />
              </div>

              {/* Email */}
              <div className="md:col-span-2 group relative">
                <div className="absolute left-3 top-3 text-zinc-400 group-focus-within:text-purple-500 transition-colors">
                  <Mail size={18} />
                </div>
                <input 
                  required
                  name="email"
                  type="email" 
                  placeholder="EMAIL ADDRESS"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-zinc-100 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-purple-500 text-zinc-900 dark:text-zinc-100 transition-all"
                />
              </div>

              {/* Password */}
              <div className="group relative">
                <div className="absolute left-3 top-3 text-zinc-400 group-focus-within:text-purple-500 transition-colors">
                  <Lock size={18} />
                </div>
                <input 
                  required
                  name="password"
                  type="password" 
                  placeholder="PASSWORD"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full bg-zinc-100 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-purple-500 text-zinc-900 dark:text-zinc-100 transition-all"
                />
              </div>

              {/* Confirm Password */}
              <div className="group relative">
                <input 
                  required
                  name="password_confirmation"
                  type="password" 
                  placeholder="CONFIRM PASSWORD"
                  value={formData.password_confirmation}
                  onChange={handleChange}
                  className="w-full bg-zinc-100 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 py-3 px-4 text-sm focus:outline-none focus:border-purple-500 text-zinc-900 dark:text-zinc-100 transition-all"
                />
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 py-3 mt-4 font-bold hover:bg-purple-600 hover:text-white transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : (
                <>
                  <span>CREATE ACCOUNT</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center border-t border-zinc-200 dark:border-zinc-800 pt-4">
            <Link href="/distribuidores/login" className="text-xs text-zinc-500 hover:text-purple-500 transition-colors uppercase">
              Already authorized? Log in here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}