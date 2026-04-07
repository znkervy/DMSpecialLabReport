import { Icon } from './Icon';

export function HowItWorksPage({ onClose }: { onClose: () => void }) {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Header */}
      <div
        className="sticky top-0 z-10 px-8 py-6 border-b"
        style={{ background: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--s1)' }}
      >
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Icon.Sparkle size={24} color="var(--red)" />
            <h1 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--t1)' }}>How DexMatch Works</h1>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg border font-semibold transition-all"
            style={{ borderColor: 'var(--border)', color: 'var(--t2)' }}
          >
            Back to Jobs
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1200px] mx-auto px-8 py-12">
        {/* Introduction */}
        <div className="mb-16 text-center">
          <p style={{ fontSize: '18px', color: 'var(--t2)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.7 }}>
            DexMatch uses advanced Natural Language Processing (NLP) to analyze your CV and match you with the perfect job opportunities. 
            Here's how our 5-layer scoring system works:
          </p>
        </div>

        {/* Pipeline Overview */}
        <div className="mb-16">
          <h2 className="mb-8" style={{ fontSize: '28px', fontWeight: 800, color: 'var(--t1)', textAlign: 'center' }}>
            The Matching Pipeline
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { num: '0', title: 'Document Loading', desc: 'Extract text from PDF, DOCX, or TXT files', color: '#3B82F6' },
              { num: '1', title: 'Text Preprocessing', desc: 'Clean and normalize text for analysis', color: '#8B5CF6' },
              { num: '2-3', title: 'Multi-Layer Scoring', desc: 'TF-IDF, Semantic, Experience, Skills', color: '#EC4899' },
              { num: '4', title: 'Final Computation', desc: 'Combine scores with bonuses/penalties', color: '#F59E0B' },
              { num: '5', title: 'Generate Verdict', desc: 'Assign match tier and recommendations', color: '#10B981' },
            ].map((layer, i) => (
              <div
                key={i}
                className="p-6 rounded-xl border text-center"
                style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div
                  className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center"
                  style={{ background: `${layer.color}15`, color: layer.color, fontFamily: 'DM Mono', fontSize: '18px', fontWeight: 700 }}
                >
                  {layer.num}
                </div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--t1)', marginBottom: '6px' }}>
                  {layer.title}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--t3)', lineHeight: 1.5 }}>
                  {layer.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scoring Layers Detail */}
        <div className="mb-16">
          <h2 className="mb-8" style={{ fontSize: '28px', fontWeight: 800, color: 'var(--t1)', textAlign: 'center' }}>
            Scoring Layers Explained
          </h2>

          <div className="space-y-6">
            {/* Layer 1: TF-IDF */}
            <div className="p-8 rounded-2xl border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
              <div className="flex items-start gap-4">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: '#E8F5E9' }}
                >
                  <Icon.BarChart size={28} color="#10B981" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--t1)' }}>
                      Layer 1: TF-IDF + Cosine Similarity
                    </h3>
                    <div
                      className="px-4 py-1.5 rounded-full"
                      style={{ background: '#E8F5E9', color: '#10B981', fontSize: '14px', fontWeight: 700 }}
                    >
                      25% Weight
                    </div>
                  </div>
                  <p style={{ fontSize: '15px', color: 'var(--t2)', lineHeight: 1.7, marginBottom: '12px' }}>
                    TF-IDF (Term Frequency-Inverse Document Frequency) identifies the "unique signature" of your CV by analyzing 
                    which words are most important. We then use cosine similarity to measure how closely your CV matches the job description.
                  </p>
                  <div className="flex items-center gap-2">
                    <Icon.Check size={14} color="#10B981" />
                    <span style={{ fontSize: '13px', color: 'var(--t3)' }}>
                      Focuses on keyword matching and document similarity
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Layer 2: Semantic */}
            <div className="p-8 rounded-2xl border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
              <div className="flex items-start gap-4">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: '#F3E5F5' }}
                >
                  <Icon.Sparkle size={28} color="#A855F7" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--t1)' }}>
                      Layer 2: Semantic Similarity (AI Word Embeddings)
                    </h3>
                    <div
                      className="px-4 py-1.5 rounded-full"
                      style={{ background: '#F3E5F5', color: '#A855F7', fontSize: '14px', fontWeight: 700 }}
                    >
                      30% Weight
                    </div>
                  </div>
                  <p style={{ fontSize: '15px', color: 'var(--t2)', lineHeight: 1.7, marginBottom: '12px' }}>
                    Using SpaCy's AI model (en_core_web_md), we convert text into 300-dimensional word embeddings that understand 
                    meaning and context. This allows us to match concepts even when exact words differ (e.g., "Python developer" ≈ "Python engineer").
                  </p>
                  <div className="flex items-center gap-2">
                    <Icon.Check size={14} color="#A855F7" />
                    <span style={{ fontSize: '13px', color: 'var(--t3)' }}>
                      Understands synonyms, related concepts, and contextual meaning
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Layer 3: Experience */}
            <div className="p-8 rounded-2xl border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
              <div className="flex items-start gap-4">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: '#FFF3E0' }}
                >
                  <Icon.Briefcase size={28} color="#F59E0B" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--t1)' }}>
                      Layer 3: Experience Extraction & Matching
                    </h3>
                    <div
                      className="px-4 py-1.5 rounded-full"
                      style={{ background: '#FFF3E0', color: '#F59E0B', fontSize: '14px', fontWeight: 700 }}
                    >
                      15% Weight
                    </div>
                  </div>
                  <p style={{ fontSize: '15px', color: 'var(--t2)', lineHeight: 1.7, marginBottom: '12px' }}>
                    We extract years of experience from your CV using regex patterns (e.g., "5 years", "10+ years") and match it 
                    against job requirements. Different seniority levels have different thresholds: Junior (0 yrs), Mid (2 yrs), Senior (5 yrs), Lead (7 yrs).
                  </p>
                  <div className="flex items-center gap-2">
                    <Icon.Check size={14} color="#F59E0B" />
                    <span style={{ fontSize: '13px', color: 'var(--t3)' }}>
                      Automatically detects and validates experience level
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Layer 4: Skills */}
            <div className="p-8 rounded-2xl border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
              <div className="flex items-start gap-4">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: '#FCE4EC' }}
                >
                  <Icon.Tag size={28} color="#EC4899" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--t1)' }}>
                      Layer 4: Skills Matching
                    </h3>
                    <div
                      className="px-4 py-1.5 rounded-full"
                      style={{ background: '#FCE4EC', color: '#EC4899', fontSize: '14px', fontWeight: 700 }}
                    >
                      30% Weight
                    </div>
                  </div>
                  <p style={{ fontSize: '15px', color: 'var(--t2)', lineHeight: 1.7, marginBottom: '12px' }}>
                    We check each required skill against your CV to calculate a skill match percentage. This is the most heavily 
                    weighted component because having the right skills is critical for job success.
                  </p>
                  <div className="flex items-center gap-2">
                    <Icon.Check size={14} color="#EC4899" />
                    <span style={{ fontSize: '13px', color: 'var(--t3)' }}>
                      Direct skill-to-skill matching with highest impact on final score
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final Score Calculation */}
        <div className="mb-16">
          <h2 className="mb-8" style={{ fontSize: '28px', fontWeight: 800, color: 'var(--t1)', textAlign: 'center' }}>
            Final Score Calculation
          </h2>

          <div className="p-8 rounded-2xl border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <div className="mb-6">
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--t1)', marginBottom: '12px' }}>
                Step 1: Weighted Combination
              </h3>
              <div
                className="p-4 rounded-lg font-mono text-sm"
                style={{ background: 'var(--surface-2)', color: 'var(--t2)' }}
              >
                Raw Score = (TF-IDF × 0.25) + (Semantic × 0.30) + (Experience × 0.15) + (Skills × 0.30)
              </div>
            </div>

            <div className="mb-6">
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--t1)', marginBottom: '12px' }}>
                Step 2: Apply Boost
              </h3>
              <div
                className="p-4 rounded-lg font-mono text-sm"
                style={{ background: 'var(--surface-2)', color: 'var(--t2)' }}
              >
                Base Score = sqrt(Raw Score) × 1.1
              </div>
              <p style={{ fontSize: '13px', color: 'var(--t3)', marginTop: '8px' }}>
                Square root scaling provides a moderate boost to help good matches reach competitive scores
              </p>
            </div>

            <div className="mb-6">
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--t1)', marginBottom: '12px' }}>
                Step 3: Modifiers
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg border" style={{ borderColor: '#10B981', background: '#E8F5E9' }}>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#10B981', marginBottom: '6px' }}>
                    Bonus: +10%
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--t2)' }}>
                    Applied when candidate has certifications AND applying for senior role
                  </div>
                </div>
                <div className="p-4 rounded-lg border" style={{ borderColor: '#EF4444', background: '#FEE2E2' }}>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#EF4444', marginBottom: '6px' }}>
                    Penalty: up to -25%
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--t2)' }}>
                    Applied proportionally based on missing required skills
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--t1)', marginBottom: '12px' }}>
                Step 4: Safety Checks
              </h3>
              <div className="p-4 rounded-lg border" style={{ borderColor: '#F59E0B', background: '#FFF3E0' }}>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#F59E0B', marginBottom: '6px' }}>
                  Score Capped at 30%
                </div>
                <div style={{ fontSize: '12px', color: 'var(--t2)' }}>
                  If CV has 0 skills detected AND 0 experience, OR if CV is too short (&lt; 50 characters)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Match Tiers */}
        <div className="mb-16">
          <h2 className="mb-8" style={{ fontSize: '28px', fontWeight: 800, color: 'var(--t1)', textAlign: 'center' }}>
            Match Tiers
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { tier: 'LEGENDARY', range: '90%+', emoji: '🏆', desc: 'Elite Four Material', color: '#10B981', bg: '#E8F5E9' },
              { tier: 'STRONG', range: '75-89%', emoji: '⚡', desc: 'Battle Ready', color: '#10B981', bg: '#E8F5E9' },
              { tier: 'POTENTIAL', range: '60-74%', emoji: '🌱', desc: 'Mid Evolution', color: '#F59E0B', bg: '#FFF3E0' },
              { tier: 'WEAK', range: '40-59%', emoji: '💧', desc: 'Needs Training', color: '#F59E0B', bg: '#FFF3E0' },
              { tier: 'MISMATCH', range: '< 40%', emoji: '❌', desc: 'Super Ineffective', color: '#EF4444', bg: '#FEE2E2' },
            ].map((tier, i) => (
              <div
                key={i}
                className="p-6 rounded-xl border text-center"
                style={{ background: tier.bg, borderColor: tier.color }}
              >
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>{tier.emoji}</div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: tier.color, marginBottom: '4px' }}>
                  {tier.tier}
                </div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--t2)', marginBottom: '6px' }}>
                  {tier.range}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--t3)' }}>
                  {tier.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why This Approach */}
        <div className="p-8 rounded-2xl" style={{ background: 'linear-gradient(135deg, var(--navy) 0%, #1A1E35 100%)' }}>
          <h2 className="mb-6" style={{ fontSize: '24px', fontWeight: 800, color: 'white', textAlign: 'center' }}>
            Why This Approach Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Icon.Sparkle,
                title: 'Multi-Dimensional Analysis',
                desc: 'Combines statistical methods (TF-IDF) with AI (semantic embeddings) for comprehensive matching',
              },
              {
                icon: Icon.BarChart,
                title: 'Balanced Weighting',
                desc: 'Skills and semantic understanding get the highest weights (30% each) because they matter most',
              },
              {
                icon: Icon.Check,
                title: 'Quality Safeguards',
                desc: 'Automatic detection of empty or low-quality CVs prevents inflated scores',
              },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div
                  className="w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center"
                  style={{ background: 'rgba(255,255,255,0.1)' }}
                >
                  <item.icon size={24} color="var(--gold)" />
                </div>
                <div style={{ fontSize: '16px', fontWeight: 700, color: 'white', marginBottom: '8px' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
