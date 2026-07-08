import { motion } from 'framer-motion';
import { BookOpen, Globe, Users, Trophy, Sparkles } from 'lucide-react';
import AuthForm from '@/components/auth/AuthForm';

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-24 md:pb-0 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream to-sage/10" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-coral/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-honey/10 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-5xl"
      >
        <div className="bg-white rounded-3xl shadow-elevated overflow-hidden grid grid-cols-1 md:grid-cols-2">
          {/* Left side - decorative */}
          <div className="hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-forest to-sage text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                沉浸式语言学习
              </div>
              <h2 className="font-display text-3xl mb-4 leading-tight">开启你的<br />多语种之旅</h2>
              <p className="text-white/70 leading-relaxed">加入全球学习者社区，通过系统化课程与互动练习，让语言学习变得有趣且高效。</p>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-4">
              {[
                { icon: Globe, label: '3 种语言', value: '英/日/韩' },
                { icon: Users, label: '全球社区', value: '10000+' },
                { icon: Trophy, label: '成就系统', value: '12 枚徽章' },
                { icon: BookOpen, label: '分级课程', value: '15+ 级别' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                  <stat.icon className="w-5 h-5 text-honey mb-2" />
                  <p className="text-xs text-white/60">{stat.label}</p>
                  <p className="text-sm font-bold">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - form */}
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <div className="text-center mb-8 md:hidden">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-forest mb-4">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="font-display text-3xl text-forest">LinguaFlow</h1>
            </div>
            <AuthForm />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
