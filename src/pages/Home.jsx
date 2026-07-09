import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { ArrowRight, BadgeCheck, Banknote, BarChart3, CheckCircle2, ClipboardCheck, Coins, LayoutDashboard, ShieldCheck, Sparkles, TimerReset, UsersRound, WalletCards } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../lib/api';

const slides = [
  ['Earn from focused micro tasks', 'Complete real buyer campaigns, submit proof, and grow your coin balance with confidence.'],
  ['Launch campaigns without busywork', 'Buyers can publish tasks, review submissions, and reward quality workers from one dashboard.'],
  ['Admin tools that keep trust high', 'Manage users, withdrawals, task quality, and platform activity with role-based controls.']
];

export default function Home() {
  const [workers, setWorkers] = useState([]);
  useEffect(() => {
    if (import.meta.env.VITE_ENABLE_LIVE_HOME === 'true') {
      api.get('/users/top-workers').then(({ data }) => setWorkers(data)).catch(() => setWorkers([]));
    }
  }, []);

  return (
    <div>
      <section className="hero">
        <Swiper modules={[Autoplay, Pagination]} autoplay={{ delay: 3200 }} pagination loop>
          {slides.map(([title, copy]) => (
            <SwiperSlide key={title}>
              <motion.div className="hero-slide" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }}>
                <div className="hero-copy">
                  <span className="eyebrow"><Sparkles size={16} /> Trusted micro earning workspace</span>
                  <h1>{title}</h1>
                  <p>{copy}</p>
                  <div className="hero-actions">
                    <Link className="primary-btn" to="/register">Start earning <ArrowRight size={18} /></Link>
                    <Link className="hero-link" to="/login">Login to dashboard</Link>
                  </div>
                </div>
                <div className="hero-preview" aria-label="Platform dashboard preview">
                  <div className="preview-top"><span></span><strong>Live Task Board</strong><small>Today</small></div>
                  <div className="preview-stat-row">
                    <div><Coins size={18} /><strong>18,420</strong><span>Coins paid</span></div>
                    <div><ClipboardCheck size={18} /><strong>312</strong><span>Tasks active</span></div>
                  </div>
                  <div className="preview-list">
                    <p><CheckCircle2 size={17} /> YouTube comment task <strong>12 coins</strong></p>
                    <p><TimerReset size={17} /> App review campaign <strong>18 coins</strong></p>
                    <p><ShieldCheck size={17} /> Admin verified payout <strong>$42</strong></p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="metric-strip">
        <div><strong>24K+</strong><span>proofs reviewed</span></div>
        <div><strong>8.7K</strong><span>registered workers</span></div>
        <div><strong>96%</strong><span>approval clarity</span></div>
        <div><strong>3 roles</strong><span>one platform</span></div>
      </section>

      <section className="section role-section">
        <div className="section-head"><span>Role Based Platform</span><h2>Separate tools for every workflow</h2></div>
        <div className="role-grid">
          <article><UsersRound /><h3>Worker</h3><p>Browse tasks, submit proof, track approvals, and request withdrawals after reaching the minimum coin balance.</p></article>
          <article><LayoutDashboard /><h3>Buyer</h3><p>Create campaigns, control coin budget, review submissions, and reward workers from a focused dashboard.</p></article>
          <article><ShieldCheck /><h3>Admin</h3><p>Manage users, roles, tasks, withdrawal requests, and platform quality with protected admin actions.</p></article>
        </div>
      </section>

      <section className="section">
        <div className="section-head"><span>Best Workers</span><h2>Top coin holders this week</h2></div>
        <div className="worker-grid">
          {(workers.length ? workers : demoWorkers).map((worker) => (
            <article className="worker-card" key={worker.email}>
              <img src={worker.photo} alt={worker.name} />
              <strong>{worker.name}</strong>
              <span>{worker.coin} available coins</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section split-band">
        <div><BadgeCheck /><h3>Proof-first workflow</h3><p>Every task collects clear submission details so reviews stay fast and fair.</p></div>
        <div><TimerReset /><h3>Deadline aware</h3><p>Workers can compare completion dates and rewards before choosing a task.</p></div>
        <div><ShieldCheck /><h3>Role protected</h3><p>Worker, Buyer, and Admin tools are separated with authorization rules.</p></div>
      </section>

      <section className="section category-section">
        <div className="section-head"><span>Task Categories</span><h2>Campaigns workers can understand quickly</h2></div>
        <div className="category-grid">
          {categories.map(([name, count, Icon]) => (
            <article key={name}>
              <Icon size={22} />
              <strong>{name}</strong>
              <span>{count} sample tasks</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section earning-band">
        <div>
          <span className="eyebrow"><Banknote size={16} /> Coin logic</span>
          <h2>Simple earning and withdrawal calculation</h2>
          <p>Buyers purchase 10 coins for 1 dollar. Workers withdraw 1 dollar with 20 coins, starting from a minimum 200 coin balance.</p>
        </div>
        <div className="earning-math">
          <p><strong>200 coins</strong><span>Minimum withdrawal</span></p>
          <p><strong>$10</strong><span>Worker payout value</span></p>
          <p><strong>Instant</strong><span>Admin review queue</span></p>
        </div>
      </section>

      <section className="section">
        <div className="section-head"><span>Testimonials</span><h2>What users say</h2></div>
        <Swiper className="testimonial-swiper" modules={[Autoplay, Pagination]} autoplay={{ delay: 2800 }} pagination loop>
          {testimonials.map((item) => (
            <SwiperSlide key={item.name}>
              <article className="testimonial">
                <img src={item.photo} alt={item.name} />
                <p>"{item.quote}"</p>
                <strong>{item.name}</strong>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="section process">
        <div><span>1</span><h3>Create or choose tasks</h3><p>Buyers post campaigns while workers select jobs that match their time and skill.</p></div>
        <div><span>2</span><h3>Submit review-ready proof</h3><p>Workers share the exact evidence requested by the buyer.</p></div>
        <div><span>3</span><h3>Earn, buy, or withdraw</h3><p>Coins move through approvals, purchases, and withdrawal requests.</p></div>
      </section>

      <section className="final-cta">
        <div>
          <h2>Ready to manage micro tasks professionally?</h2>
          <p>Create an account as a Worker or Buyer and move straight into the dashboard.</p>
        </div>
        <Link className="primary-btn" to="/register">Create free account <ArrowRight size={18} /></Link>
      </section>
    </div>
  );
}

const demoWorkers = [
  { name: 'Rina Akter', email: 'rina@example.com', coin: 920, photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop' },
  { name: 'Tanvir Hasan', email: 'tanvir@example.com', coin: 870, photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop' },
  { name: 'Nadia Islam', email: 'nadia@example.com', coin: 760, photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop' },
  { name: 'Arman Hossain', email: 'arman@example.com', coin: 690, photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop' },
  { name: 'Maliha Noor', email: 'maliha@example.com', coin: 620, photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop' },
  { name: 'Sabbir Rahman', email: 'sabbir@example.com', coin: 590, photo: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=400&auto=format&fit=crop' }
];

const testimonials = [
  { name: 'Buyer: Orion Media', quote: 'EarnPilot made campaign reviews organized and much faster than spreadsheet tracking.', photo: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=400&auto=format&fit=crop' },
  { name: 'Worker: Shila Das', quote: 'I can see reward, deadline, and proof rules before spending time on a task.', photo: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400&auto=format&fit=crop' },
  { name: 'Admin: Growth Desk', quote: 'The role dashboard keeps payments, users, and task quality visible.', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop' }
];

const categories = [
  ['Social Engagement', 38, UsersRound],
  ['Product Review', 24, ClipboardCheck],
  ['SEO Signals', 19, BarChart3],
  ['Wallet Payout', 12, WalletCards]
];
