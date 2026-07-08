import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/App';
import { cn } from '@/lib/utils';

type AuthMode = 'login' | 'register' | 'forgot';

export default function AuthForm() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, register } = useAuthStore();
  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'login') {
      if (login(email, password)) {
        showToast('登录成功！欢迎回来', 'success');
        setTimeout(() => { window.location.href = '/'; }, 600);
      } else {
        setError('邮箱或密码错误');
        showToast('邮箱或密码错误', 'error');
      }
    } else if (mode === 'register') {
      if (password.length < 6) {
        setError('密码长度至少为 6 位');
        showToast('密码长度至少为 6 位', 'error');
        return;
      }
      if (register(email, nickname, password)) {
        showToast('注册成功！欢迎加入', 'success');
        setTimeout(() => { window.location.href = '/'; }, 600);
      } else {
        setError('注册失败，请检查输入');
        showToast('注册失败，请检查输入', 'error');
      }
    } else {
      showToast('密码重置链接已发送至您的邮箱', 'success');
    }
  };

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setError('');
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white rounded-3xl shadow-elevated p-8 border border-forest/5">
        <h2 className="font-display text-2xl text-forest text-center mb-2">
          {mode === 'login' ? '欢迎回来' : mode === 'register' ? '创建账户' : '找回密码'}
        </h2>
        <p className="text-stone/50 text-center text-sm mb-8">
          {mode === 'login' ? '继续你的语言学习之旅' : mode === 'register' ? '开启全新的学习体验' : '我们将发送重置链接到你的邮箱'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-forest mb-1.5">邮箱</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone/40" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-forest/10 focus:border-coral focus:outline-none transition-colors text-sm"
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-sm font-medium text-forest mb-1.5">昵称</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone/40" />
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-forest/10 focus:border-coral focus:outline-none transition-colors text-sm"
                  placeholder="语言探索者"
                  required
                />
              </div>
            </div>
          )}

          {mode !== 'forgot' && (
            <div>
              <label className="block text-sm font-medium text-forest mb-1.5">密码</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone/40" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 rounded-xl border-2 border-forest/10 focus:border-coral focus:outline-none transition-colors text-sm"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone/40 hover:text-stone"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button type="submit" className="w-full btn-primary py-3">
            {mode === 'login' ? '登录' : mode === 'register' ? '注册' : '发送重置链接'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-stone/60">
          {mode === 'login' && (
            <>
              <button onClick={() => switchMode('forgot')} className="text-coral hover:underline">忘记密码？</button>
              <span className="mx-2">·</span>
              <button onClick={() => switchMode('register')} className="text-coral hover:underline">创建账户</button>
            </>
          )}
          {mode === 'register' && (
            <button onClick={() => switchMode('login')} className="text-coral hover:underline">已有账户？登录</button>
          )}
          {mode === 'forgot' && (
            <button onClick={() => switchMode('login')} className="text-coral hover:underline">返回登录</button>
          )}
        </div>
      </div>
    </div>
  );
}
