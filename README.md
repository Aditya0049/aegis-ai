# 🛡️ Aegis AI | Midnight Hackathon

> **Confidential AI inference powered by zkML and the Midnight Network.**

## 🌟 The Problem
Artificial Intelligence is revolutionizing every industry, but it fundamentally clashes with data privacy. Today, utilizing powerful AI models requires handing over highly sensitive personal data—whether it's financial records or medical histories—to centralized servers. 

**We shouldn't have to choose between capability and confidentiality.**

## 💡 The Solution: Aegis AI
Aegis AI is a confidential AI inference platform built on the Midnight network. It allows users to run AI models on their personal data without ever exposing that data to the model provider, the network nodes, or the public ledger.

By utilizing **Zero-Knowledge Machine Learning (zkML)** integrated with Midnight's **shielded smart contracts**, Aegis AI guarantees the integrity of the AI response while keeping the inputs absolutely private.

## 🏗️ Architecture & Data Flow

```mermaid
sequenceDiagram
    participant User
    participant Local Client
    participant zkML Circuit
    participant Midnight Network
    
    User->>Local Client: Inputs sensitive medical data
    Local Client->>Local Client: Encrypts payload
    Local Client->>zkML Circuit: Runs AI model on encrypted data
    zkML Circuit-->>Local Client: Generates cryptographic proof (π) and Output
    Local Client->>Midnight Network: Submits proof (π) to Compact Contract
    Midnight Network->>Midnight Network: Verifies proof in shielded state
    Midnight Network-->>Local Client: Returns Verification Receipt
    Local Client->>User: Displays verified AI analysis
```

## ⚙️ Built With
*   **Frontend:** Next.js (App Router), React, Tailwind CSS v4, Framer Motion
*   **Smart Contracts:** Midnight Compact Language
*   **Cryptography:** Zero-Knowledge Proofs (Simulation for demo purposes)
*   **Deployment:** Vercel

## 🚀 Getting Started

To run the Aegis AI local simulation:

```bash
# Clone the repository
git clone https://github.com/Aditya0049/aegis-ai.git

# Install dependencies
cd aegis-ai
npm install

# Start the development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Repository Structure
*   `/src/app`: Contains the Next.js frontend application and UI components.
*   `/contracts`: Contains the Midnight `Compact` smart contract logic for verifying the zkML proofs (mocked for hackathon constraints).

## 🔮 Business Value & Vision
Aegis AI unlocks massive enterprise value for highly regulated industries like **Healthcare** and **Finance**. By proving compliance and execution without exposing raw data, institutions can leverage AI without violating HIPAA or financial privacy laws. 

Our long-term vision is to expand Aegis AI into a decentralized marketplace where researchers can train models on encrypted, crowdsourced data.
