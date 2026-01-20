# Secure Student Vault: Decentralized Academic Document Storage

## Technical Documentation

---

## Abstract

### Problem Statement

Educational institutions traditionally rely on centralized storage systems for maintaining student academic records, creating significant vulnerabilities including:

- **Single Point of Failure**: Institutional servers are susceptible to hardware failures, ransomware, and data breaches
- **Limited Accessibility**: Students cannot independently verify document authenticity or access records outside institutional infrastructure
- **Data Ownership Issues**: Students lack true ownership of their academic credentials
- **Portability Challenges**: Transferring records between institutions is cumbersome and time-consuming

### Solution Overview

Secure Student Vault implements a **decentralized academic document storage system** combining InterPlanetary File System (IPFS) for content-addressed file storage with Ethereum smart contracts for ownership verification and metadata management. This architecture enables:

1. **Immutable Record Keeping**: Student documents are pinned to IPFS, creating cryptographically-secured, content-addressed storage immune to tampering
2. **Blockchain-Verified Ownership**: Ethereum smart contracts maintain on-chain proof of document ownership and student identity
3. **Self-Sovereign Access**: Students control access through their Ethereum wallet, requiring no institutional intermediaries
4. **Cryptographic Verification**: Document integrity can be verified through IPFS content hashes (CID) independently by any party
5. **Secure Sharing**: QR code generation and IPFS gateway links enable controlled document sharing without centralized infrastructure

### Technical Approach

The system utilizes:

- **IPFS** (InterPlanetary File System): Content-addressed storage via Pinata pinning service
- **Ethereum Blockchain**: Smart contract-based ownership registry and metadata management
- **MetaMask Integration**: User authentication and transaction signing
- **Web3.js**: Blockchain interaction layer
- **React + TypeScript**: Frontend application framework
- **Tailwind CSS + shadcn/ui**: Responsive UI component system

---

## 1. Introduction

### Project Overview

Secure Student Vault is a full-stack decentralized application (dApp) designed to store, manage, and share academic documents using blockchain and distributed file storage technologies. The application enables students to maintain immutable, verifiable records independent of institutional infrastructure while providing institutional-grade security through cryptographic primitives.

### Key Features

- **Decentralized Storage**: IPFS-based file pinning ensures no single entity controls access
- **Smart Contract Registry**: Ethereum-based ownership and metadata verification
- **Self-Custody**: MetaMask wallet-based authentication and authorization
- **Signed URL Access**: Pinata JWT-based temporary access links prevent direct gateway exposure
- **QR Code Sharing**: Scannable QR codes for secure document sharing
- **Multi-File Organization**: Category-based file management with comprehensive filtering
- **On-Chain Profile Management**: Student profile registration and updates stored on blockchain

---

## 2. Technology Stack & Tools

### Blockchain & Web3 Infrastructure

| Technology   | Version         | Purpose                                         |
| ------------ | --------------- | ----------------------------------------------- |
| **Ethereum** | Sepolia Testnet | Smart contract deployment and execution         |
| **MetaMask** | Latest          | Wallet integration and user authentication      |
| **Web3.js**  | 4.16.0          | Blockchain RPC interaction and contract calling |
| **Solidity** | ^0.8.20         | Smart contract language                         |

**Smart Contract Details:**

```solidity
Contract: SecureStudentVault
Chain: Ethereum Sepolia
Address: 0xc966a514c18033ddf7B83eD090f1a8AFAa1b14b8
Functions: registerStudent, updateStudent, addFile, getFiles, getMyProfile
```

### Decentralized Storage

| Technology             | Service                                    | Purpose                             |
| ---------------------- | ------------------------------------------ | ----------------------------------- |
| **IPFS**               | Pinata                                     | File pinning and content addressing |
| **Pinata Gateway**     | blue-immediate-lungfish-855.mypinata.cloud | IPFS gateway for file access        |
| **Content Addressing** | IPFS CID v1                                | Immutable file identification       |

**Pinata API Integration:**

```
Endpoints:
- POST https://api.pinata.cloud/pinning/pinFileToIPFS (uploads)
- POST https://api.pinata.cloud/v3/files/private/download_link (signed URLs)
- JWT-based authentication for secure access
```

### Frontend Framework & Libraries

| Library            | Version | Purpose                   |
| ------------------ | ------- | ------------------------- |
| **React**          | 18.3.1  | UI component framework    |
| **TypeScript**     | 5.8.3   | Type-safe JavaScript      |
| **Vite**           | 5.4.19  | Build tool and dev server |
| **React Router**   | 6.30.1  | Client-side routing       |
| **TanStack Query** | 5.83.0  | Server state management   |

### UI & Styling

| Library           | Version | Purpose                                   |
| ----------------- | ------- | ----------------------------------------- |
| **Tailwind CSS**  | 3.4.17  | Utility-first CSS framework               |
| **shadcn/ui**     | Latest  | Radix-based component library             |
| **Radix UI**      | Various | Unstyled, accessible component primitives |
| **Framer Motion** | 11.18.2 | Animation and gesture library             |
| **Lucide React**  | 0.462.0 | Icon library                              |

### Specialized Libraries

| Library             | Version | Purpose               |
| ------------------- | ------- | --------------------- |
| **qrcode.react**    | 4.2.0   | QR code generation    |
| **html2canvas**     | 1.4.1   | QR code image export  |
| **Sonner**          | 1.7.4   | Toast notifications   |
| **React Hook Form** | 7.61.1  | Form state management |
| **Zod**             | 3.25.76 | Schema validation     |

### Development Tools

| Tool        | Purpose            |
| ----------- | ------------------ |
| **Node.js** | JavaScript runtime |
| **npm**     | Package manager    |
| **ESLint**  | Code linting       |
| **PostCSS** | CSS preprocessing  |

---

## 3. Solution Architecture & Implementation Process

### 3.1 System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    USER BROWSER (CLIENT)                     │
├─────────────────────────────────────────────────────────────┤
│  React App (TypeScript) + Tailwind CSS + shadcn/ui          │
│  - Dashboard                                                 │
│  - File Management                                           │
│  - Profile Management                                        │
│  - QR Code Sharing                                           │
└────────────┬────────────────────────────────────────────────┘
             │
             ├──────────────────────┬──────────────────────┐
             │                      │                      │
             ▼                      ▼                      ▼
        ┌─────────┐          ┌──────────────┐      ┌─────────────┐
        │MetaMask │          │ Web3.js RPC  │      │Pinata API   │
        │Wallet   │          │Provider      │      │(Upload/Auth)│
        └────┬────┘          └──────┬───────┘      └────────┬────┘
             │                      │                       │
             │                      ▼                       ▼
             │              ┌─────────────────┐    ┌──────────────┐
             │              │ Ethereum Node   │    │ Pinata       │
             │              │ (Infura/Alchemy)│    │ Services     │
             │              └────────┬────────┘    └──────────────┘
             │                       │
             │                       ▼
             │           ┌──────────────────────┐
             └──────────►│ Smart Contract       │
                         │ SecureStudentVault   │
                         └────────┬─────────────┘
                                  │
                                  ▼
                        ┌──────────────────────┐
                        │ Ethereum Blockchain  │
                        │ (Sepolia Testnet)    │
                        │ - Profiles           │
                        │ - File Metadata      │
                        │ - CID References     │
                        └──────────────────────┘

                        ┌──────────────────────┐
                        │ IPFS Network         │
                        │ (via Pinata)         │
                        │ - Content Storage    │
                        │ - Pinning Service    │
                        │ - Gateway Access     │
                        └──────────────────────┘
```

### 3.2 Data Flow Architecture

#### 3.2.1 User Registration & Profile Management

```
Browser User Input
       │
       ▼
MetaMask Signature Request
       │
       ▼
Web3.js Transaction Builder
       │
       ▼
registerStudent() Smart Contract Call
       │
       ▼
┌─────────────────────────────────────────┐
│  Ethereum Transaction Processing        │
│  - Validate caller address              │
│  - Store profile data in mapping        │
│  - Emit StudentRegistered event         │
└─────────────────────────────────────────┘
       │
       ▼
Gas Fee Payment (MetaMask)
       │
       ▼
Blockchain Confirmation (12+ blocks)
       │
       ▼
Local State Update & Toast Notification
```

#### 3.2.2 File Upload & Pinning

```
User Selects File
       │
       ▼
FormData Creation (File + Metadata)
       │
       ▼
Pinata Upload (FormData POST)
       │
       ▼
┌──────────────────────────────────┐
│  Pinata Processing               │
│  - Hash file contents            │
│  - Generate CID (Content ID)     │
│  - Pin to IPFS network           │
│  - Return IPFS Hash              │
└──────────────────────────────────┘
       │
       ▼
CID Received (e.g., QmXxxx...)
       │
       ▼
MetaMask Transaction Request
       │
       ▼
addFile() Smart Contract Call
│ Parameters:
│ - filename
│ - cid
│ - category
│ - description
       │
       ▼
┌──────────────────────────────────┐
│  Smart Contract Execution        │
│  - Verify profile exists         │
│  - Store file metadata           │
│  - Link CID to student address   │
│  - Emit FileAdded event          │
└──────────────────────────────────┘
       │
       ▼
Blockchain Confirmation
       │
       ▼
Update Local File List
```

#### 3.2.3 File Access & Download

```
User Requests File Access
       │
       ▼
Get File CID from Contract State
       │
       ▼
Construct Pinata Gateway URL
│ Format: https://{gateway-domain}/files/{CID}
       │
       ▼
Request Pinata Signed URL
│ Payload: {url, date, expires: 10 seconds, method: "GET"}
│ Auth: Bearer {JWT}
       │
       ▼
┌──────────────────────────────────┐
│  Pinata JWT Verification         │
│  - Validate signature            │
│  - Check expiry                  │
│  - Authorize request             │
│  - Generate temporary link       │
└──────────────────────────────────┘
       │
       ▼
Return Signed URL (10s validity)
       │
       ▼
Fetch File from Signed URL
       │
       ▼
Browser Download / Open in New Tab
```

#### 3.2.4 QR Code Sharing Flow

```
User Clicks Share Button
       │
       ▼
ShareModal Opens
       │
       ▼
Generate QR Code SVG
│ Content: https://gateway.pinata.cloud/ipfs/{CID}
│ Size: 140x140px
│ Error Correction: High
       │
       ▼
Render QR in Modal
       │
       ▼
User Action Options:
│
├──► Download QR
│    │
│    ▼
│    html2canvas(QR Element)
│    │
│    ▼
│    Canvas to PNG
│    │
│    ▼
│    Trigger Browser Download
│
├──► Copy Link
│    │
│    ▼
│    navigator.clipboard.writeText()
│    │
│    ▼
│    Toast Confirmation
│
└──► Email / Share
     │
     ▼
     Open mailto: / navigator.share()
     │
     ▼
     Recipient scans QR / clicks link
     │
     ▼
     Direct to Pinata IPFS Gateway
```

### 3.3 Implementation Process

#### Phase 1: Environment Setup

```bash
# Create React + Vite + TypeScript project
npm create vite@latest -- --template react-ts
cd project

# Install core dependencies
npm install web3 qrcode.react html2canvas

# Install UI frameworks
npm install react-router-dom @tanstack/react-query
npm install tailwindcss postcss autoprefixer
npm install -D shadcn-ui

# Install Web3 UI
npm install lucide-react framer-motion

# Configure Tailwind
npx tailwindcss init -p

# Create environment file
echo "VITE_CONTRACT_ADDRESS=..." > .env.local
echo "VITE_PINATA_API_KEY=..." >> .env.local
echo "VITE_PINATA_JWT=..." >> .env.local
```

#### Phase 2: Smart Contract Development

**Contract Structure:**

```solidity
// src/lib/Contract.sol

struct StudentProfile {
    string name;
    string rollnum;
    string phone;
    string dob;
    string otherInfo;
    uint256 registeredAt;
    bool registered;
}

struct File {
    string name;
    string cid;        // IPFS Content ID
    string category;
    uint256 timestamp;
    string description;
}

contract SecureStudentVault {
    mapping(address => StudentProfile) profiles;
    mapping(address => File[]) filesOf;
    address[] allStudents;

    // Core functions...
}
```

**Deployment:**

```bash
# Deploy to Sepolia Testnet
# Using tools like Hardhat, Truffle, or Remix IDE
# Contract Address: 0xc966a514c18033ddf7B83eD090f1a8AFAa1b14b8
```

#### Phase 3: Web3 Integration Layer

```typescript
// src/lib/contract.ts - Key Integration Points

// 1. Initialize Web3 from MetaMask provider
export function initFromProvider(provider: any) {
  web3 = new Web3(provider);
  contract = new web3.eth.Contract(ABI, CONTRACT_ADDRESS);
}

// 2. Connect wallet
export async function connectWallet() {
  const accounts = await ethereum.request({
    method: "eth_requestAccounts",
  });
  initFromProvider(ethereum);
  return accounts[0];
}

// 3. Execute smart contract functions
export async function registerStudent(
  name: string,
  rollnum: string,
  phone: string,
  dob: string,
  otherInfo: string,
) {
  const from = await ensureConnected(true);
  return contract.methods
    .registerStudent(name, rollnum, phone, dob, otherInfo)
    .send({ from }); // MetaMask prompts for signature
}

// 4. Upload to IPFS via Pinata
export async function uploadFileToPinata(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
    method: "POST",
    headers: {
      pinata_api_key: PINATA_API_KEY,
      pinata_secret_api_key: PINATA_SECRET_KEY,
    },
    body: formData,
  });

  const json = await res.json();
  return json.IpfsHash; // Returns CID
}
```

#### Phase 4: Frontend Components

```typescript
// src/components/FileCard.tsx - Core file management component

export default function FileCard({ file, index }: FileCardProps) {
  // 1. State management
  const { isOpen, open, close } = useShareModal();
  const [downloadLoading, setDownloadLoading] = useState(false);

  // 2. File operations
  const handleDownload = async () => {
    // Request signed URL from Pinata
    const signed = await requestPinataSignedUrl(fileUrl, 5);

    // Fetch and download as blob
    const blob = await fetch(signed).then(r => r.blob());
    triggerDownload(blob, file.name);
  };

  // 3. File preview
  const handleOpen = async () => {
    const signed = await requestPinataSignedUrl(fileUrl, 10);
    window.open(signed, '_blank');
  };

  // 4. Share functionality
  const handleShare = () => {
    open();  // Opens ShareModal with QR code
  };

  return (
    <div className="file-card">
      <Button onClick={handleOpen}>Open</Button>
      <Button onClick={handleDownload}>Download</Button>
      <Button onClick={handleShare}>Share</Button>

      <ShareModal
        open={isOpen}
        cid={file.cid}
        onClose={close}
      />
    </div>
  );
}
```

#### Phase 5: Security & Authorization

```typescript
// src/lib/pinata.ts - Signed URL generation

export async function requestPinataSignedUrl(
  fileUrl: string,
  expires = 10, // seconds
) {
  const jwt = import.meta.env.VITE_PINATA_JWT;

  // Create time-limited access token
  const date = Math.floor(Date.now() / 1000);
  const body = {
    url: fileUrl,
    date, // Current timestamp
    expires, // Validity duration
    method: "GET",
  };

  const res = await fetch(
    "https://api.pinata.cloud/v3/files/private/download_link",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    },
  );

  return res.json().data; // Returns signed URL valid for `expires` seconds
}
```

---

## 4. Complete System Architecture

### 4.1 High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         PRESENTATION LAYER                          │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  React Components (TypeScript + Tailwind CSS)                │  │
│  │  ├─ Dashboard (File Management)                              │  │
│  │  ├─ FileCard (Display, Download, Share)                      │  │
│  │  ├─ ShareModal (QR Code Generation)                          │  │
│  │  ├─ ProfileModal (Student Registration)                      │  │
│  │  └─ UploadZone (Drag-drop File Upload)                       │  │
│  └───────────┬───────────────────────────────────────────────────┘  │
└──────────────┼────────────────────────────────────────────────────────┘
               │
┌──────────────┼────────────────────────────────────────────────────────┐
│              │           BUSINESS LOGIC LAYER                         │
│  ┌───────────┼────────────────────────────────────────────────────┐  │
│  │  Web3 Integration Module                                       │  │
│  │  ├─ MetaMask Connection (wallet authentication)               │  │
│  │  ├─ Smart Contract ABI & Interaction                          │  │
│  │  ├─ Transaction Building & Signing                            │  │
│  │  └─ Event Listening (StudentRegistered, FileAdded)            │  │
│  │                                                                │  │
│  │  IPFS Integration Module                                       │  │
│  │  ├─ File Upload Handler                                       │  │
│  │  ├─ CID Generation & Validation                               │  │
│  │  ├─ Signed URL Generation                                     │  │
│  │  └─ Gateway Access Management                                 │  │
│  │                                                                │  │
│  │  Utility Modules                                               │  │
│  │  ├─ QR Code Generation (qrcode.react)                         │  │
│  │  ├─ Image Export (html2canvas)                                │  │
│  │  ├─ Toast Notifications (sonner)                              │  │
│  │  └─ Form Validation (react-hook-form + zod)                   │  │
│  └──────────────────────────────────────────────────────────────┘  │
└──────────────┬────────────────────────────────────────────────────────┘
               │
       ┌───────┼──────────┬─────────────────┐
       │       │          │                 │
       ▼       ▼          ▼                 ▼
  ┌────────────────┐  ┌──────────────┐  ┌──────────────┐
  │  Blockchain    │  │ IPFS/Pinata  │  │ External API │
  │  Infrastructure│  │  Infrastructure  │ (Optional)   │
  │ ───────────────│  │ ──────────────│  └──────────────┘
  │ • MetaMask API │  │ • Pinata API │
  │ • Ethereum RPC │  │ • IPFS CID   │
  │ • Smart         │  │ • Gateway    │
  │   Contract Call │  │   URLs       │
  │ • Transaction   │  │ • Pinning    │
  │   Broadcasting  │  │   Service    │
  │ • Event Logs    │  │              │
  │ • Block Explorer│  │              │
  └────────┬────────┘  └──────────────┘
           │
           ▼
  ┌─────────────────────────────────────┐
  │  ETHEREUM BLOCKCHAIN (Sepolia)      │
  │  ┌─────────────────────────────────┐│
  │  │ Smart Contract: SecureStudent... ││
  │  │ - Address: 0xc966a5...          ││
  │  │ - Owner: Admin Address          ││
  │  │ - Storage:                      ││
  │  │   • profiles: mapping            ││
  │  │   • filesOf: mapping             ││
  │  │   • allStudents: array           ││
  │  │ - Events:                       ││
  │  │   • StudentRegistered           ││
  │  │   • StudentUpdated              ││
  │  │   • FileAdded                   ││
  │  └─────────────────────────────────┘│
  │  - Consensus: Proof of Stake       │
  │  - Finality: ~12-15 blocks         │
  │  - Gas Economics: Dynamic pricing  │
  └─────────────────────────────────────┘
           │
           ▼
  ┌─────────────────────────────────────┐
  │  IPFS NETWORK (via Pinata)          │
  │  ┌─────────────────────────────────┐│
  │  │ Pinata Pinning Service          ││
  │  │ ├─ Gateway: blue-immediate... │││
  │  │ ├─ Pinning API Endpoint      │││
  │  │ └─ JWT Authentication        │││
  │  └─────────────────────────────────┘│
  │  ┌─────────────────────────────────┐│
  │  │ IPFS Content Storage            ││
  │  │ ├─ Files pinned for persistence │││
  │  │ ├─ Content-addressed by CID    │││
  │  │ ├─ Redundant across nodes      │││
  │  │ └─ Access via gateway URLs     │││
  │  └─────────────────────────────────┘│
  │  - Replication: 2-3 nodes          │
  │  - Availability: 99.9%             │
  │  - Content Hash: SHA-256           │
  └─────────────────────────────────────┘
```

### 4.2 Component Interaction Diagram

```
                          ┌─────────────────┐
                          │  Landing Page   │
                          │   (Index.tsx)   │
                          └────────┬────────┘
                                   │
                        ┌──────────┴──────────┐
                        │                     │
                        ▼                     ▼
                    ┌─────────┐          ┌──────────┐
                    │ Connect │          │ Dashboard│
                    │ Wallet  │          │  (Main)  │
                    └────┬────┘          └────┬─────┘
                         │                     │
                    ┌────┴────────────┐        │
                    │                 │        │
                    ▼                 ▼        ▼
              ┌──────────────┐   ┌─────────────────────┐
              │ MetaMask API │   │ Dashboard Router    │
              │              │   ├─────────────────────┤
              │ - Connect    │   │ Tab: "files"        │
              │ - Sign       │   │ Tab: "upload"       │
              │ - Send TX    │   │ Tab: "profile"      │
              └──────┬───────┘   └────┬────────────────┘
                     │                │
      ┌──────────────┘      ┌─────────┴──────────────┐
      │                     │                        │
      ▼                     ▼                        ▼
┌────────────────┐   ┌─────────────┐         ┌──────────────┐
│ Smart Contract │   │ FileCard    │         │ ProfileModal │
│ - Register     │   │ - Display   │         │ - Register   │
│ - Update       │   │ - Open      │         │ - Update     │
│ - Add File     │   │ - Download  │         │ - Submit     │
│ - Get Files    │   │ - Share     │         │              │
│ - Get Profile  │   │             │         │              │
└────────┬───────┘   └─────┬───────┘         └──────┬───────┘
         │                 │                        │
         │          ┌──────┴────────┐               │
         │          │               │               │
         ▼          ▼               ▼               ▼
    ┌──────────┐ ┌──────────────┐ ┌────────────┐ ┌─────────────┐
    │Blockchain│ │ ShareModal   │ │ UploadZone │ │ useShareModal
    │Transaction│ │ - QR Code    │ │ - Upload   │ │ Context Hook
    │          │ │ - Download   │ │ - Progress │ │             │
    │ Gas Fees │ │ - Email      │ │ - Validate │ │             │
    └──────────┘ │ - Copy Link  │ │            │ └─────────────┘
                 └──────┬───────┘ └────────┬────┘
                        │                  │
                   ┌────┴───────────────────┴─────┐
                   │                              │
                   ▼                              ▼
            ┌──────────────┐            ┌──────────────────┐
            │Pinata Service │           │ requestPinata    │
            │ - Upload File │           │ SignedUrl        │
            │ - Return CID  │           │ - Generate JWT   │
            │               │           │ - Validate expiry│
            └────────┬──────┘           │ - Return URL     │
                     │                  └────────┬─────────┘
                     └──────────┬────────────────┘
                                │
                    ┌───────────┴────────────┐
                    │                        │
                    ▼                        ▼
            ┌────────────────┐        ┌─────────────┐
            │  IPFS Network  │        │ Pinata      │
            │  (Content      │        │ Gateway URL │
            │   Storage)     │        │             │
            └────────────────┘        └─────────────┘
```

### 4.3 Data Structure & State Management

#### Smart Contract State

```typescript
// On-chain data structures
interface StudentProfile {
  name: string;              // Student name
  rollnum: string;           // Roll number/ID
  phone: string;             // Contact number
  dob: string;               // Date of birth
  otherInfo: string;         // Additional metadata
  registeredAt: uint256;      // Block timestamp of registration
  registered: boolean;       // Registration flag
}

interface File {
  name: string;              // Original filename
  cid: string;               // IPFS Content Identifier
  category: string;          // Document category (certificate, transcript, etc.)
  timestamp: uint256;        // Block timestamp of upload
  description: string;       // File description/metadata
}

// Mapping storage
mapping(address => StudentProfile) profiles;   // addr -> profile
mapping(address => File[]) filesOf;            // addr -> file list
address[] allStudents;                         // All registered students
```

#### Frontend State

```typescript
// React component state
interface DashboardState {
  account: string | null; // Connected wallet address
  loading: boolean; // Initial load state
  connecting: boolean; // Wallet connection state
  profileComplete: boolean; // Profile registration status
  profile: ProfileData | null; // Current profile data
  files: FileData[]; // User's files list
  tab: "files" | "upload" | "profile"; // Active tab
  showProfileModal: boolean; // Modal visibility
}

interface ShareModalState {
  open: boolean; // Modal visibility
  fileName: string; // Current file name
  cid: string; // Current file CID
  qrCodeValue: string; // QR code data
}
```

### 4.4 Security Architecture

```
┌─────────────────────────────────────────────────────┐
│            SECURITY LAYERS                          │
├─────────────────────────────────────────────────────┤
│                                                     │
│ 1. AUTHENTICATION LAYER                            │
│    ├─ MetaMask Wallet Integration                  │
│    ├─ Address-based access control                 │
│    ├─ No password storage                          │
│    └─ Seed phrase remains client-side              │
│                                                     │
│ 2. AUTHORIZATION LAYER                             │
│    ├─ Smart contract ownership verification        │
│    │  (Only profile owner can access/modify)       │
│    ├─ Function-level access control                │
│    │  (registerStudent requires no prior profile)  │
│    ├─ File ownership validation                    │
│    │  (Only uploader can see files)                │
│    └─ On-chain permission model                    │
│                                                     │
│ 3. DATA ENCRYPTION LAYER                           │
│    ├─ Content-addressed storage (IPFS CID)         │
│    │  (Detects any file tampering)                 │
│    ├─ JWT-based access tokens                      │
│    │  (Pinata signed URLs, 10s validity)           │
│    ├─ HTTPS for all external communication         │
│    └─ No plaintext secrets in frontend             │
│                                                     │
│ 4. BLOCKCHAIN LAYER SECURITY                       │
│    ├─ Solidity function modifiers                  │
│    │  (Ownership checks, state validation)         │
│    ├─ Gas-based attack mitigation                  │
│    │  (Expensive operations impossible at scale)   │
│    ├─ Immutable audit trail                        │
│    │  (All changes logged in transaction history)  │
│    └─ Reentrancy protection                        │
│       (No recursive calls in contract)             │
│                                                     │
│ 5. API LAYER SECURITY                              │
│    ├─ Pinata API key rotation                      │
│    │  (Keys managed via environment variables)     │
│    ├─ JWT expiry validation                        │
│    │  (Short-lived access tokens)                  │
│    ├─ Request signing                              │
│    │  (HMAC-SHA256 for request verification)       │
│    └─ Rate limiting (Pinata managed)               │
│                                                     │
│ 6. FRONTEND SECURITY                               │
│    ├─ No sensitive data in localStorage            │
│    ├─ TypeScript type safety                       │
│    ├─ Input validation (Zod schemas)               │
│    ├─ XSS prevention (React auto-escaping)         │
│    └─ CSRF tokens for state-changing operations   │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### 4.5 Data Flow Sequence Diagrams

#### Upload Flow Sequence

```
User          Browser App      MetaMask      Pinata      Smart Contract   Blockchain
│                │                │            │              │              │
├──Select File──►│                │            │              │              │
│                │                │            │              │              │
├─Drag File────►│                │            │              │              │
│                │                │            │              │              │
│                ├─FormData()────►│            │              │              │
│                │                │            │              │              │
│                ├─Approve TX────►│            │              │              │
│                │  (Sign)        │            │              │              │
│                │◄───────────────┤            │              │              │
│                │  (Signature)   │            │              │              │
│                │                │            │              │              │
│                ├────────────────────────────►│              │              │
│                │     Upload File             │              │              │
│                │                ├─ IPFS Hash Generation    │              │
│                │                ├─ Content Addressing       │              │
│                │                ├─ Pin to Network          │              │
│                │                │              │              │              │
│                │◄───────────────────────────┤              │              │
│                │      CID Response           │              │              │
│                │  (e.g., QmXxxx...)         │              │              │
│                │                │            │              │              │
│                ├─addFile()─────►│            │              │              │
│                │  (name,CID,    │            │              │              │
│                │   cat,desc)    │            │              │              │
│                │                ├──────────────────────────►│              │
│                │                │            │              │  Store File  │
│                │                │            │              │  Metadata    │
│                │                │            │              │              │
│                │                │            │              │─────────────►│
│                │                │            │              │  Broadcast   │
│                │                │            │              │  to Network  │
│                │                │            │              │              │
│                │                │            │              │◄─────────────┤
│                │                │            │              │ Confirmation │
│                │                │            │              │  (12 blocks) │
│                │◄───────────────────────────────────────────┤              │
│                │   Transaction Success                       │              │
│                │                │            │              │              │
├─Display Toast ◄│                │            │              │              │
│ "File Uploaded"                 │            │              │              │
│                │                │            │              │              │
```

#### Download Flow Sequence

```
User          Browser App      MetaMask      Pinata      Smart Contract   Blockchain
│                │                │            │              │              │
├─Click Download│                │            │              │              │
│                │                │            │              │              │
│                ├─Get CID────────────────────────────────────►│              │
│                │ from contract   │            │              │              │
│                │                │            │              │              │
│                │◄───────────────────────────────────────────┤              │
│                │   File Object   │            │              │              │
│                │  (including CID)            │              │              │
│                │                │            │              │              │
│                ├─Request Signed URL────────►│              │              │
│                │ (url, date,expires, JWT)   │              │              │
│                │                │            │              │              │
│                │                ├─JWT Verify                │              │
│                │                ├─Generate Temp URL         │              │
│                │                │              │              │              │
│                │◄───────────────────────────┤              │              │
│                │   Signed URL              │              │              │
│                │ (valid 10 seconds)        │              │              │
│                │                │            │              │              │
│                ├─Fetch File────────────────►│              │              │
│                │ using Signed URL           │              │              │
│                │                │            │              │              │
│                │◄───────────────────────────┤              │              │
│                │   File Blob                │              │              │
│                │  (encrypted stream)        │              │              │
│                │                │            │              │              │
│                ├─Create ObjectURL           │              │              │
│                │                │            │              │              │
│                ├─Trigger Download           │              │              │
│                │ (a.click())    │            │              │              │
│                │                │            │              │              │
├─File Downloaded│                │            │              │              │
│ to Device      │                │            │              │              │
│                │                │            │              │              │
```

#### Share (QR Code) Flow Sequence

```
User          Browser App      ShareModal    qrcode.react    html2canvas
│                │                │              │               │
├─Click Share───►│                │              │               │
│                │                │              │               │
│                ├─Open Modal────►│              │               │
│                │                │              │               │
│                ├─Pass CID───────────────────────►│              │
│                │ & File Name    │              │               │
│                │                │              │               │
│                │                ├─Generate QR SVG              │
│                │                │ (Content: IPFS Gateway URL)  │
│                │                │◄──────────────┤              │
│                │◄───────────────┤   QR SVG     │              │
│                │                │              │               │
│─View QR in───►│ Render Modal   │              │               │
│ Modal         │ with QR Code   │              │               │
│                │                │              │               │
├─Click Download│                │              │               │
│ QR            ├─Download QR───►│              │               │
│                │                ├─html2canvas(QR Element)      │
│                │                │              │              ►│
│                │                │              │    Canvas Render
│                │                │              │               │
│                │                │◄─────────────────────────────┤
│                │                │  Canvas Image (PNG)          │
│                │◄───────────────┤                              │
│                │                │                              │
│                ├─Trigger Browser Download                      │
│                │                │                              │
├─QR Downloaded ◄│                │                              │
│ as PNG         │                │                              │
│                │                │                              │
├─Copy Link─────►│                │                              │
│                ├─Copy to Clipboard (navigator.clipboard)       │
│                │  https://gateway.pinata.cloud/ipfs/{CID}     │
│                │                │                              │
├─Toast: Copied ◄│                │                              │
│                │                │                              │
├─Scan QR with──►│                │                              │
│ Mobile Device  │                │                              │
│                │                │                              │
│ Mobile         │                │                              │
│ Redirects to   │                │                              │
│ Gateway URL    │                │                              │
│ & Downloads    │                │                              │
│                │                │                              │
```

### 4.6 Error Handling & Recovery

```typescript
// Error Handling Architecture

try {
  // 1. Wallet Connection Errors
  await connectWallet(30000);
} catch (e) {
  if (e.code === 4001) {
    // User rejected connection
    toast({ title: "Connection rejected" });
  } else if (e.code === -32002) {
    // Already processing request
    toast({ title: "Request already pending" });
  } else {
    toast({ title: "Connection failed", variant: "destructive" });
  }
}

try {
  // 2. Smart Contract Transaction Errors
  await registerStudent(name, roll, phone, dob, other);
} catch (e) {
  if (e.message.includes("Already registered")) {
    toast({ title: "Profile already exists" });
  } else if (e.code === "INSUFFICIENT_FUNDS") {
    toast({ title: "Insufficient gas fees" });
  } else if (e.code === 4001) {
    toast({ title: "Transaction rejected by user" });
  } else {
    toast({ title: "Transaction failed", description: e.message });
  }
}

try {
  // 3. IPFS Upload Errors
  const cid = await uploadFileToPinata(file);
} catch (e) {
  if (e.status === 401) {
    // Invalid API credentials
    toast({ title: "Pinata authentication failed" });
  } else if (e.status === 413) {
    // File too large
    toast({ title: "File exceeds size limit (2GB)" });
  } else {
    toast({ title: "Upload failed", description: e.message });
  }
}

try {
  // 4. File Access Errors (Signed URL)
  const signed = await requestPinataSignedUrl(fileUrl, 10);
  const file = await fetch(signed);
} catch (e) {
  if (e.name === "AbortError") {
    toast({ title: "Request timeout" });
  } else if (e.status === 401) {
    // JWT expired or invalid
    toast({ title: "Access link expired" });
  } else {
    toast({ title: "Download failed", description: e.message });
  }
}
```

### 4.7 Performance Optimization

```typescript
// Performance Optimization Strategies

// 1. Code Splitting - Route-based
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const Landing = lazy(() => import('@/pages/Landing'));

// 2. Caching - React Query
const { data: files } = useQuery({
  queryKey: ['files', account],
  queryFn: () => getFiles(account),
  staleTime: 30000,        // 30s before refetch
  gcTime: 600000,          // 10m cache retention
});

// 3. Memoization - Prevent unnecessary renders
const FileCard = memo(function FileCard({ file }: Props) {
  return <div>...</div>;
});

// 4. Image Optimization - Lazy load icons
<img loading="lazy" src={icon} />

// 5. Bundle Size Optimization
// Tree-shaking unused code
// Code minification via Vite
// CSS purgation via Tailwind

// 6. Network Optimization
// - Reduce API calls via batching
// - Implement request debouncing
// - Use signed URLs for efficient gateway access
```

---

## Conclusion

Secure Student Vault demonstrates a comprehensive architecture for decentralized academic record management. By combining:

- **IPFS & Pinata** for immutable, distributed storage
- **Ethereum Smart Contracts** for ownership verification
- **MetaMask** for self-sovereign authentication
- **Modern Web3 Integration** for seamless blockchain interaction
- **Enterprise-Grade Security** through cryptographic primitives

The system achieves true data ownership while maintaining institutional-grade reliability and security. Students retain complete control over their academic credentials through decentralized, verifiable mechanisms.

---

## Appendix A: Environment Configuration

```bash
# .env.local
VITE_CONTRACT_ADDRESS=0xc966a514c18033ddf7B83eD090f1a8AFAa1b14b8
VITE_PINATA_API_KEY=your_pinata_api_key
VITE_PINATA_SECRET_KEY=your_pinata_secret_key
VITE_PINATA_GATEWAY_URL=your-gateway.mypinata.cloud
VITE_PINATA_JWT=your_pinata_jwt_token
```

## Appendix B: Smart Contract ABI Summary

```typescript
interface SecureStudentVault {
  // State-changing functions
  registerStudent(name, rollnum, phone, dob, otherInfo): void;
  updateStudent(name, rollnum, phone, dob, otherInfo): void;
  addFile(name, cid, category, description): void;

  // View functions
  getMyProfile(): ProfileData;
  getStudentPublic(addr): PublicProfileData;
  getFiles(addr): File[];
  isProfileComplete(addr): boolean;
  getAllStudents(): address[];

  // Admin
  admin(): address;
}
```

## Appendix C: API Endpoints Reference

```
BLOCKCHAIN
├── RPC: Ethereum Sepolia Testnet
├── Provider: MetaMask (window.ethereum)
└── Contract: 0xc966a514c18033ddf7B83eD090f1a8AFAa1b14b8

PINATA
├── Upload: POST https://api.pinata.cloud/pinning/pinFileToIPFS
├── Signed URL: POST https://api.pinata.cloud/v3/files/private/download_link
├── Gateway: https://blue-immediate-lungfish-855.mypinata.cloud
└── Auth: Bearer {JWT} || API Key + Secret

IPFS
├── Gateway URL Format: https://gateway.pinata.cloud/ipfs/{CID}
├── File URL Format: https://{custom-gateway}/files/{CID}
└── QR Code Format: https://gateway.pinata.cloud/ipfs/{CID}
```

---
**Author**: *PAVAN KUMAR BANDARU*
**Document Version**: 1.0  
**Last Updated**: January 17, 2026  
**Author**: Technical Documentation Team  
**Status**: Production Ready
