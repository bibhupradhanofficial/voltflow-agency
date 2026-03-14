import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { motion } from 'framer-motion';
import { 
  TrendUp, 
  CurrencyDollar, 
  Users, 
  Target, 
  FloppyDisk, 
  SpinnerGap,
  CheckCircle,
  SignOut,
  ArrowRight
} from '@phosphor-icons/react';

const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [goal, setGoal] = useState('');
  const [income, setIncome] = useState(0);
  const [clients, setClients] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) throw error;
      
      if (data) {
        setProfile(data);
        setGoal(data.goal || '');
        setIncome(data.income || 0);
        setClients(data.clients_count || 0);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { error } = await supabase
        .from('profiles')
        .update({
          goal,
          income,
          clients_count: clients,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

      if (error) throw error;
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <SpinnerGap className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="section-container py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-heading font-bold mb-2">
            Welcome, <span className="text-primary">{profile?.full_name || 'Partner'}</span>
          </h1>
          <p className="text-text-secondary">
            Manage your agency performance and targets.
          </p>
        </div>
        <button 
          onClick={handleLogout}
          className="btn-secondary px-6 py-2.5 text-sm flex items-center gap-2"
        >
          <SignOut weight="bold" />
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Stats Summary */}
        <div className="glass-card p-8 rounded-3xl border border-white/10 flex items-center gap-6">
          <div className="p-4 bg-primary/10 rounded-2xl text-primary">
            <CurrencyDollar size={32} weight="duotone" />
          </div>
          <div>
            <p className="text-text-secondary text-sm font-medium uppercase tracking-wider">Current Income</p>
            <p className="text-3xl font-heading font-bold">${income.toLocaleString()}</p>
          </div>
        </div>

        <div className="glass-card p-8 rounded-3xl border border-white/10 flex items-center gap-6">
          <div className="p-4 bg-primary/10 rounded-2xl text-primary">
            <Users size={32} weight="duotone" />
          </div>
          <div>
            <p className="text-text-secondary text-sm font-medium uppercase tracking-wider">Active Clients</p>
            <p className="text-3xl font-heading font-bold">{clients}</p>
          </div>
        </div>

        <div className="glass-card p-8 rounded-3xl border border-white/10 flex items-center gap-6">
          <div className="p-4 bg-primary/10 rounded-2xl text-primary">
            <Target size={32} weight="duotone" />
          </div>
          <div>
            <p className="text-text-secondary text-sm font-medium uppercase tracking-wider">Primary Goal</p>
            <p className="text-xl font-heading font-bold truncate max-w-[200px]">{goal || 'Not set'}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Update Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-10 rounded-[32px] border border-white/10"
        >
          <h2 className="text-2xl font-heading font-bold mb-8 flex items-center gap-3">
            <TrendUp className="text-primary" weight="bold" />
            Update Metrics
          </h2>
          
          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Agency Goal</label>
              <textarea
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g. Reach $50k MRR by Q4"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-4 text-white focus:outline-none focus:border-primary/50 transition-colors resize-none h-32"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Monthly Income ($)</label>
                <input
                  type="number"
                  value={income}
                  onChange={(e) => setIncome(Number(e.target.value))}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-4 text-white focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Client Count</label>
                <input
                  type="number"
                  value={clients}
                  onChange={(e) => setClients(Number(e.target.value))}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-4 text-white focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="btn-primary w-full py-4 text-lg group flex items-center justify-center gap-2"
            >
              {saving ? (
                <SpinnerGap className="w-6 h-6 animate-spin" />
              ) : saved ? (
                <>
                  <CheckCircle weight="fill" className="w-6 h-6" />
                  Saved Changes
                </>
              ) : (
                <>
                  <FloppyDisk weight="bold" />
                  Save Performance Data
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Website Info */}
        <div className="flex flex-col gap-8">
          <div className="glass-card p-8 rounded-3xl border border-white/10">
            <h3 className="text-xl font-heading font-bold mb-4">Website Connection</h3>
            <div className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl mb-6">
              <CheckCircle weight="fill" className="text-emerald-500 w-5 h-5" />
              <span className="text-emerald-500 text-sm font-medium">Domain linked: {profile?.website || 'None'}</span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              Your website is currently being monitored by our VoltFlow performance engine. 
              The metrics above help us optimize your high-voltage digital experience.
            </p>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-white/10 bg-gradient-to-br from-primary/5 to-transparent">
            <h3 className="text-xl font-heading font-bold mb-4">Pro Tip</h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              Increasing your client count by just 20% while maintaining your current conversion strategy 
              could lead to a major lift in your quarterly projection.
            </p>
            <button className="text-primary text-sm font-bold flex items-center gap-2 group">
              View Growth Blueprint
              <ArrowRight weight="bold" className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
