export interface Vehicle {
  plateNumber: string;
  makeModel: string;
  transmission: "automatic" | "manual";
}

export interface Profile {
  fullName: string;
  phone: string;
  role: "owner" | "driver";
  vehicle: Vehicle | null;
}

export function getProfile(): Profile | null {
  const raw = localStorage.getItem("wayhome_profile");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Profile;
  } catch {
    return null;
  }
}

export function getPlateNumber(fallback = "LSR-452-XY"): string {
  return getProfile()?.vehicle?.plateNumber || fallback;
}
