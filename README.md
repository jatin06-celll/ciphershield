# CipherShield AI 🔐

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-8-47A248?logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Multi--Stage-2496ED?logo=docker&logoColor=white)
![AWS EC2](https://img.shields.io/badge/AWS-EC2-FF9900?logo=amazonwebservices&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)

A production-ready full-stack MERN application implementing an **Enhanced Dynamic Hill Cipher** with SPN (Substitution-Permutation Network) architecture, dual S-Box layers, image encryption, ML-based security prediction, and a professional cybersecurity dashboard.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Clone & Setup

```bash
# Server setup
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and JWT_SECRET
npm install
npm run dev

# Client setup (new terminal)
cd client
npm install
npm run dev
```

### 2. Access
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Health check**: http://localhost:5000/api/health

---

## 🗂 Project Structure

```
ciphershield-ai/
├── client/                    # React + Vite + Tailwind frontend
│   ├── src/
│   │   ├── pages/             # 11 application pages
│   │   ├── components/        # Shared UI components
│   │   ├── store/             # Zustand state management
│   │   └── lib/               # API client + utils
│   └── package.json
│
└── server/                    # Node.js + Express backend
    ├── src/
    │   ├── crypto/
    │   │   ├── hillCipher.js      # Enhanced Hill Cipher engine
    │   │   ├── securityAnalysis.js # Entropy, avalanche, NPCR/UACI
    │   │   └── mlPredictor.js     # JS-based ML classifier
    │   ├── models/            # MongoDB schemas
    │   ├── routes/            # REST API routes
    │   ├── middleware/        # JWT auth
    │   └── index.js
    └── package.json
```

---

## 🔐 Cryptographic Architecture

For a complete, in-depth explanation of the core algorithms, mathematics, and ML weighting, please read the [Project Summary and Architecture Document](./Project_Summary_and_Architecture.md).

### Enhanced Hill Cipher Engine (`hillCipher.js`)
1. **Dynamic Key Generation** — `K = SHA-512(masterKey + timestamp + nonce + salt)` → invertible matrix (mod 256/257). Validates mathematically that the matrix is non-zero and invertible.
2. **Dual S-Box Substitution** — High/Low byte substitution using an AES-inspired non-linear S-Box before matrix multiplication to thwart linear cryptanalysis.
3. **Permutation** — Shuffles bytes across blocks using a deterministic hash of the nonce/timestamp.
4. **Matrix Multiplication** — Hill cipher with prime modular arithmetic (mod 256). Provides robust diffusion.
5. **Byte Mixing** — Rotational shifts based on round numbers.

### Security Analysis (`securityAnalysis.js`)
Calculates real-time mathematical proofs of cipher strength:
- **Shannon Entropy** (Randomness of bytes)
- **Avalanche Effect** (Bit-flip sensitivity)
- **NPCR & UACI** (Differential image attacks)
- **Correlation** (Adjacent pixel relationships)

### Machine Learning Predictor (`mlPredictor.js`)
A pure JavaScript decision-tree heuristic classifier.
- Extracts features from the `securityAnalysis` metrics.
- Applies specific cryptographic weights (e.g., Entropy: 0.25, Avalanche: 0.20).
- Normalizes scores and applies a softmax-style curve to predict Weak/Moderate/Strong/Very Strong with confidence percentages.

### Supported Matrix Sizes
- 2×2, 3×3, 4×4, 8×8

### Configurable Rounds
- 2, 4, 8, 16

---

## 📊 Security Metrics

| Metric | Description |
|--------|-------------|
| Shannon Entropy | Measures randomness (ideal: 8.0 bits/byte) |
| Avalanche Effect | Bit change % when one input bit flips (ideal: 50%) |
| NPCR | Number of Pixel Change Rate for images |
| UACI | Unified Average Changing Intensity for images |
| PSNR | Peak Signal-to-Noise Ratio |
| Correlation | Adjacent pixel/byte correlation (ideal: ~0) |

---

## 🛠 Tech Stack

**Frontend**: React, Vite, Tailwind CSS, Framer Motion, Recharts, Zustand, Axios, React Router, Lucide React

**Backend**: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, Multer

**DevOps & Cloud**: Docker (multi-stage build), Docker Compose, AWS EC2

---

## 🐳 Docker & AWS EC2 Deployment

This project uses a unified multi-stage `Dockerfile` that builds the React frontend (`npm run build`) and serves both the UI and Express API from a single container on port `5003`.

### Build & Run Locally
```bash
docker build -t ciphershield-app .
docker run -d --name ciphershield-app -p 5003:5003 --env-file ./server/.env ciphershield-app
```
Or with Docker Compose:
```bash
docker compose up --build -d
```

### Deploy on AWS EC2 (`linux/amd64`)
```bash
# Build for linux/amd64 and push to Docker Hub
docker buildx build --platform linux/amd64 -t <dockerhub-user>/ciphershield-app:latest . --push

# On your AWS EC2 instance
docker pull <dockerhub-user>/ciphershield-app:latest
docker run -d --name ciphershield-app --restart unless-stopped -p 5003:5003 --env-file .env <dockerhub-user>/ciphershield-app:latest
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/login` | Login + JWT |
| POST | `/api/encrypt/text` | Text encryption |
| POST | `/api/encrypt/decrypt-text` | Text decryption |
| POST | `/api/encrypt/file` | File encryption |
| POST | `/api/encrypt/image` | Image encryption |
| POST | `/api/analysis/avalanche` | Avalanche test |
| POST | `/api/analysis/entropy` | Entropy calculation |
| POST | `/api/analysis/key-sensitivity` | Key sensitivity |
| POST | `/api/compare/algorithms` | Algorithm benchmark |
| POST | `/api/ml/predict` | ML strength prediction |
| GET  | `/api/admin/stats` | Admin statistics |
| GET  | `/api/admin/users` | User management |

---

## 🎓 Academic Reference

This project implements concepts from:
- Hill Cipher (L.S. Hill, 1929)
- SPN Architecture (modern block cipher design)
- NPCR/UACI image encryption analysis standards
- Shannon entropy theory

**Suitable for**: Hackathons, Research Demonstrations, Portfolio
