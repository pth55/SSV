import Web3 from "web3";
import type { Contract } from "web3-eth-contract";
import ABI from "./abi";

// Hardcoded config
export const CONTRACT_ADDRESS =
  import.meta.env.VITE_CONTRACT_ADDRESS ||
  "0xc966a514c18033ddf7B83eD090f1a8AFAa1b14b8";
export const PINATA_API_KEY = import.meta.env.VITE_PINATA_API_KEY;
export const PINATA_SECRET_KEY = import.meta.env.VITE_PINATA_SECRET_KEY;
// export const IPFS_GATEWAY = import.meta.env.VITE_PINATA_GATEWAY_URL
export const IPFS_GATEWAY = "https://gateway.pinata.cloud/ipfs/";

let web3: Web3 | null = null;
let contract: Contract<typeof ABI> | null = null;

/* ---------- init helpers ---------- */

export function initFromProvider(provider: any) {
  web3 = new Web3(provider);
  contract = new web3.eth.Contract(ABI, CONTRACT_ADDRESS);
  return { web3, contract };
}

export function getWeb3(): Web3 | null {
  if (!web3) {
    if (typeof window !== "undefined" && (window as any).ethereum) {
      initFromProvider((window as any).ethereum);
    } else {
      web3 = new Web3(Web3.givenProvider || null);
    }
  }
  return web3;
}

export function getContract() {
  if (!contract) {
    const w3 = getWeb3();
    if (!w3) throw new Error("web3 not available");
    contract = new w3.eth.Contract(ABI, CONTRACT_ADDRESS);
  }
  return contract;
}

/* ---------- wallet/account helpers ---------- */

export async function getAccounts(): Promise<string[]> {
  if (typeof window === "undefined") return [];
  const ethereum = (window as any).ethereum;

  if (!ethereum && !web3) {
    const w = getWeb3();
    if (!w) return [];
  }

  try {
    if (ethereum && ethereum.request) {
      const accs = await ethereum.request({ method: "eth_accounts" });
      return Array.isArray(accs) ? accs : [];
    }
    const w3 = getWeb3();
    if (!w3) return [];
    const accs = await w3.eth.getAccounts();
    return Array.isArray(accs) ? accs : [];
  } catch (err) {
    console.warn("getAccounts failed:", err);
    return [];
  }
}

export async function connectWallet(timeoutMs = 30000): Promise<string> {
  if (typeof window === "undefined") throw new Error("Window not available");
  const ethereum = (window as any).ethereum;

  if (!ethereum)
    throw new Error(
      "MetaMask not detected. Please install MetaMask to continue."
    );

  const req = ethereum.request({ method: "eth_requestAccounts" });
  const timeout = new Promise<never>((_, reject) =>
    setTimeout(
      () => reject(new Error("Connection timed out. Please try again.")),
      timeoutMs
    )
  );

  const accounts = (await Promise.race([req, timeout])) as string[];
  if (!accounts || !accounts.length) throw new Error("No accounts returned");
  initFromProvider(ethereum);
  return accounts[0];
}

export async function ensureConnected(prompt = false): Promise<string | null> {
  const accs = await getAccounts();
  if (accs && accs.length) {
    if (typeof window !== "undefined" && (window as any).ethereum) {
      initFromProvider((window as any).ethereum);
    }
    return accs[0];
  }
  if (prompt) {
    return await connectWallet();
  }
  return null;
}

/* ---------- event subscriptions ---------- */

export function onAccountsChanged(
  cb: (accounts: string[]) => void
): () => void {
  if (typeof window === "undefined") return () => {};
  const ethereum = (window as any).ethereum;

  if (ethereum && ethereum.on) {
    const handler = (accounts: string[]) => {
      try {
        cb(Array.isArray(accounts) ? accounts : []);
      } catch (e) {
        console.error("onAccountsChanged cb error:", e);
      }
    };
    ethereum.on("accountsChanged", handler);
    return () => {
      try {
        ethereum.removeListener("accountsChanged", handler);
      } catch (e) {
        console.warn("removeListener accountsChanged failed", e);
      }
    };
  }
  return () => {};
}

export function onChainChanged(cb: (chainId: string) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const ethereum = (window as any).ethereum;

  if (ethereum && ethereum.on) {
    const handler = (chainId: string) => {
      try {
        initFromProvider(ethereum);
        cb(chainId);
      } catch (e) {
        console.error("onChainChanged cb error:", e);
      }
    };
    ethereum.on("chainChanged", handler);
    return () => {
      try {
        ethereum.removeListener("chainChanged", handler);
      } catch (e) {
        console.warn("removeListener chainChanged failed", e);
      }
    };
  }
  return () => {};
}

/* ---------- wrapped contract calls ---------- */

export async function isProfileComplete(address: string): Promise<boolean> {
  const c = getContract();
  return c.methods.isProfileComplete(address).call();
}

export async function registerStudent(
  name: string,
  rollnum: string,
  phone: string,
  dob: string,
  otherInfo: string
) {
  const from = await ensureConnected(true);
  if (!from) throw new Error("Not connected");
  const c = getContract();
  return c.methods
    .registerStudent(name, rollnum, phone, dob, otherInfo)
    .send({ from });
}

export async function updateStudent(
  name: string,
  rollnum: string,
  phone: string,
  dob: string,
  otherInfo: string
) {
  const from = await ensureConnected(true);
  if (!from) throw new Error("Not connected");
  const c = getContract();
  return c.methods
    .updateStudent(name, rollnum, phone, dob, otherInfo)
    .send({ from });
}

export async function addFileOnChain(
  name: string,
  cid: string,
  category: string,
  description: string
) {
  const from = await ensureConnected(true);
  if (!from) throw new Error("Not connected");
  const c = getContract();
  return c.methods.addFile(name, cid, category, description).send({ from });
}

export interface ProfileData {
  name: string;
  rollnum: string;
  phone: string;
  dob: string;
  otherInfo: string;
  registeredAt: number | bigint | string;
}

export async function getMyProfile(
  account: string | null = null
): Promise<ProfileData> {
  const from = account ?? (await ensureConnected(false));
  if (!from) throw new Error("No connected account");
  const c = getContract();
  const result = await c.methods.getMyProfile().call({ from });

  // Handle different return formats
  if (Array.isArray(result)) {
    return {
      name: result[0] || "",
      rollnum: result[1] || "",
      phone: result[2] || "",
      dob: result[3] || "",
      otherInfo: result[4] || "",
      registeredAt: result[5] || 0,
    };
  }

  return {
    name: (result as any).name || "",
    rollnum: (result as any).rollnum || "",
    phone: (result as any).phone || "",
    dob: (result as any).dob || "",
    otherInfo: (result as any).otherInfo || "",
    registeredAt: (result as any).registeredAt || 0,
  };
}

export interface FileData {
  name: string;
  cid: string;
  category: string;
  timestamp: number | bigint | string;
  description: string;
}

export async function getFiles(address: string): Promise<FileData[]> {
  const c = getContract();
  const result = await c.methods.getFiles(address).call();
  return Array.isArray(result) ? (result as unknown as FileData[]) : [];
}

/* ---------- pinata upload ---------- */

export async function uploadFileToPinata(file: File): Promise<string> {
  const url = "https://api.pinata.cloud/pinning/pinFileToIPFS";
  const data = new FormData();
  data.append("file", file);

  const res = await fetch(url, {
    method: "POST",
    headers: {
      pinata_api_key: PINATA_API_KEY,
      pinata_secret_api_key: PINATA_SECRET_KEY,
    },
    body: data,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error("Upload failed: " + errText);
  }
  const json = await res.json();
  return json.IpfsHash;
}

/* ---------- convenience ---------- */

export async function getConnectedAccount(): Promise<string | null> {
  const accs = await getAccounts();
  return accs && accs.length ? accs[0] : null;
}

export function disconnect() {
  web3 = null;
  contract = null;
}
