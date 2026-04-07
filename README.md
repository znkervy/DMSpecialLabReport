# DexMatch: CV-to-Job Matching System
## Document Analysis / Text Analysis Machine Learning Program

---

## 📋 Project Overview

**DexMatch** is an intelligent document analysis system that scans CVs, analyzes them using multi-layer machine learning techniques, and generates meaningful recommendations, interpretations, and decision-support outputs for job matching.

This project fulfills the requirements of a **Document Analysis / Text Analysis Machine Learning Program** by:
- ✅ Accepting documents as input (PDF, DOCX, TXT)
- ✅ Extracting and analyzing textual content
- ✅ Applying intelligent models and algorithms
- ✅ Producing outputs beyond raw scores
- ✅ Explaining and recommending based on results

---

## 🎯 Foundation & Extension

### Academic Foundation: TF-IDF + Cosine Similarity
The project begins with concepts learned in class:
- **TF-IDF (Term Frequency-Inverse Document Frequency)**: Identifies important keywords in documents
- **Cosine Similarity**: Measures document similarity in vector space

### Extension Beyond the Foundation
We extended beyond basic cosine similarity by implementing a **5-layer intelligent scoring system**:

#### Layer 0: Document Loading
- Extracts text from PDF, DOCX, and TXT formats
- Handles corrupted files with fallback mechanisms

#### Layer 1: Text Preprocessing  
- Normalizes text (lowercase, remove punctuation, stopwords)
- Prepares clean text for analysis

#### Layer 2-3: Multi-Dimensional Scoring
1. **TF-IDF + Cosine Similarity (25% weight)**
   - Statistical keyword matching
   - Document-level similarity

2. **Semantic Similarity via Word Embeddings (30% weight)**
   - Uses SpaCy's en_core_web_md model
   - 300-dimensional word vectors
   - Understands synonyms and related concepts
   - Example: "Python developer" ≈ "Python engineer"

3. **Experience Extraction & Matching (15% weight)**
   - Regex pattern recognition for years of experience
   - Matches against job seniority requirements
   - Validates qualification level

4. **Direct Skills Matching (30% weight)**
   - Explicit skill-to-skill comparison
   - Highest weight because skills are most critical
   - Clear, interpretable results

#### Layer 4: Final Score Computation
```python
# Weighted combination
raw = (tfidf × 0.25) + (semantic × 0.30) + (experience × 0.15) + (skills × 0.30)

# Square root boost for realistic scores
base = sqrt(raw) × 1.1

# Intelligent modifiers
bonus = +10% if (senior role AND has certifications)
penalty = -25% × (missing_skills / total_skills)

# Safety checks
if (0 skills AND 0 experience) OR (CV too short):
    final = min(final, 30%)
```

#### Layer 5: Verdict Generation
- Converts scores to meaningful tiers
- Generates explanations and recommendations

---

## 🧠 Why This Approach is More Intelligent

### Problem with Pure Cosine Similarity
- Only matches exact keywords
- Misses semantic relationships
- Ignores structured information
- Produces only numerical scores

### Our Multi-Layer Solution
1. **Combines Multiple Methods**: Statistical (TF-IDF) + AI (embeddings) + Pattern Recognition (regex) + Direct Matching
2. **Weighted Appropriately**: Skills (30%) and Semantic (30%) get highest weights based on real-world importance
3. **Context-Aware**: Adjusts for seniority level and certifications
4. **Quality Control**: Detects and handles empty/low-quality CVs
5. **Explainable**: Each component contributes transparently

### Justification for Each Layer

**Why TF-IDF (25%)?**
- Fast, reliable baseline
- Captures keyword importance
- Academic foundation of the project

**Why Semantic Embeddings (30%)?**
- Understands meaning beyond exact words
- Matches "software engineer" with "software developer"
- Provides intelligent "soft" matching

**Why Experience Extraction (15%)?**
- Critical qualification factor
- Not captured by text similarity
- Validates minimum requirements

**Why Skills Matching (30%)?**
- Most actionable factor for candidates
- Strongest predictor of job success
- Clear and interpretable

---

## 📊 Outputs Beyond Numerical Scores

### 1. Match Percentages with Tiers
```
85% Match - Great Match ⚡
```
- **90%+**: LEGENDARY MATCH - Elite Four Material
- **75-89%**: STRONG CANDIDATE - Battle Ready  
- **60-74%**: POTENTIAL CANDIDATE - Mid Evolution
- **40-59%**: WEAK MATCH - Needs Training
- **<40%**: TYPE MISMATCH - Super Ineffective

### 2. Skill Breakdown
```
5/6 Skills Matched
✓ Python ✓ React ✓ Node.js ✓ Docker ✓ AWS
✗ Kubernetes
```
- Shows exactly which skills are matched
- Identifies missing skills
- Actionable for candidates

### 3. Company-Specific Recommendations

**Why You're a Strong Match:**
- ✓ Strong Skill Alignment: You have 5/6 required skills
- ✓ Highly Competitive Profile: 83% skill coverage
- ✓ Urgent Opening Match: Apply now for priority review

**Points of Improvement:**
- ⚡ Add Kubernetes: Appears in most listings
- ⚡ Demonstrate Skill Depth: Showcase Docker projects

### 4. General Career Advice
```
1. Add High-Demand Skills [HIGH IMPACT]
   Consider adding Data Analysis, Cloud Computing.
   These appear in 15+ job listings.

2. Improve CV Structure [MEDIUM IMPACT]
   Use clear headers like "Skills", "Experience".
   List skills as bullet points for better extraction.
```

### 5. Warning Messages
```
⚠️ No Skills Detected in Your CV

We couldn't identify any technical skills. This significantly 
impacts your match scores (capped at 30%).

To improve:
• Add a dedicated "Skills" section
• List specific tools and technologies
• Include certifications
```

### 6. Downloadable Analysis Report
- Complete profile summary
- Top company matches with explanations
- Skill gap analysis
- Improvement recommendations

---

## 🎓 Use Case: Resume-to-Job-Description Matching

### Real-World Problem
- Job seekers apply blindly to dozens of positions
- 75% of resumes rejected by ATS systems
- Candidates don't know which skills to develop
- HR receives hundreds of unqualified applications

### Our Solution
- Instant analysis against 50+ job positions
- Personalized recommendations per company
- Skill gap identification
- Career development guidance

### Target Users
1. **Job Seekers**: Understand fit, learn what to improve
2. **HR Professionals**: Objective screening, consistent evaluation
3. **Career Counselors**: Data-driven advice, track progress

---

## 🔧 Technical Implementation

### Technology Stack

**Backend (Python):**
- FastAPI - REST API framework
- scikit-learn - TF-IDF vectorization, cosine similarity
- SpaCy (en_core_web_md) - Word embeddings, semantic similarity
- PyPDF2 - PDF text extraction
- python-docx - DOCX text extraction

**Frontend (TypeScript/React):**
- React 18 - UI framework
- Vite - Build tool
- TypeScript - Type safety
- Tailwind CSS - Styling

### Key Algorithms
1. Text Preprocessing (Layer 1)
2. TF-IDF Vectorization (Layer 2A)
3. Semantic Similarity (Layer 2B)
4. Experience Extraction (Layer 3A)
5. Experience Matching (Layer 3B)
6. Skills Matching (Layer 3C)
7. Final Score Computation (Layer 4)
8. Verdict Generation (Layer 5)

---

## ⚡ Setup & Installation

### Prerequisites
- Node.js v18+
- Python 3.10+

### Frontend Setup
```bash
npm install
npm run dev
```
Frontend runs at: http://localhost:5173

### Backend Setup
```bash
# Create virtual environment
python -m venv venv
.\venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Download NLP model
python -m spacy download en_core_web_md

# Run backend
python -m uvicorn main:app --reload --port 8000
```
Backend runs at: http://localhost:8000

---

## 🧪 Testing

### Sample CVs Provided
1. **sample_perfect_match_cv.txt** - 90%+ match (strong skills + experience)
2. **sample_cv_healthcare_strong.txt** - 85-95% for healthcare roles
3. **sample_cv_tech_moderate.txt** - 60-75% for tech roles (some missing skills)
4. **sample_cv_patrol_weak.txt** - 40-55% for patrol roles (wrong field)
5. **sample_cv_no_match.txt** - Chef CV with zero relevant skills

### Testing Workflow
1. Start both servers
2. Navigate to http://localhost:5173
3. Upload a sample CV
4. Observe match scores across 50+ positions
5. Click "View Full Analysis" for detailed breakdown
6. Check "How It Works" page for algorithm explanation

---

## 📈 Project Strengths

### Creativity
- Pokémon-themed interface for engagement
- Multi-company analysis (not just "best match")
- Visual design with color-coded tiers

### Innovation
- Hybrid scoring (statistical + AI)
- Dynamic weighting based on importance
- Safety checks for quality control
- In-app documentation page

### Application of Concepts
- TF-IDF and cosine similarity (foundation)
- Word embeddings (extension)
- Pattern recognition (structured data)
- Multi-layer architecture

### Critical Thinking
- Justified every weight decision
- Addressed limitations of each method
- Implemented quality safeguards
- Balanced accuracy with interpretability

### Model Understanding
- Explained how each layer learns
- Documented limitations and mitigations
- Provided transparent scoring methodology

---

## 📚 Documentation

- **README.md** - This file (project overview)
- **PROJECT_PRESENTATION_ANSWERS.md** - Detailed technical documentation
- **How It Works Page** - In-app interactive explanation
- **Code Comments** - Inline documentation in main.py

---

## 🎯 Learning Outcomes Demonstrated

✅ **Creativity**: Unique theme, multi-company insights, visual design

✅ **Innovation**: Multi-layer scoring, semantic understanding, modifier system

✅ **Application of Learned Concepts**: TF-IDF, cosine similarity, text preprocessing

✅ **Critical Thinking**: Justified weights, safety checks, quality control

✅ **Model Understanding**: Explained each layer, limitations, mitigations

✅ **Justification**: Every decision backed by reasoning and evidence

---

## 📄 Project Structure

```
dexmatch/
├── main.py                           # FastAPI backend + scoring logic
├── resume_matcher.py                 # NLP helper functions
├── requirements.txt                  # Python dependencies
├── package.json                      # Node dependencies
├── PROJECT_PRESENTATION_ANSWERS.md   # Complete documentation
├── src/
│   ├── app/
│   │   ├── App.tsx                  # Main React application
│   │   ├── components/
│   │   │   ├── HowItWorksPage.tsx  # Algorithm documentation
│   │   │   └── ...                  # Other UI components
│   │   └── data/
│   │       └── jobs.ts              # 50+ job listings
│   └── imports/logos/               # Company logos
└── sample CVs/                      # Test resume files
```

---

## 🏆 Conclusion

**DexMatch** demonstrates that intelligent text analysis goes far beyond simple similarity scores. By:
- Starting with TF-IDF/Cosine Similarity (academic foundation)
- Extending with semantic embeddings and structured extraction
- Combining multiple methods with justified weights
- Producing meaningful recommendations and explanations
- Focusing on real-world application and user needs

We've created a system that truly supports decision-making and provides actionable insights, not just numerical outputs.

---

*This project fulfills all requirements for a Document Analysis / Text Analysis Machine Learning Program with intelligent interpretation and meaningful outputs beyond raw scores.*
