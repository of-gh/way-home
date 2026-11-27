import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DestinationEntry from "./DestinationEntry";

export default function Rider() {
  const navigate = useNavigate();

  useEffect(() => {
    const profile = localStorage.getItem("wayhome_profile");
    if (!profile) {
      navigate("/profile-setup");
    }
  }, [navigate]);

  const profile = localStorage.getItem("wayhome_profile");
  if (!profile) return null;

  return <DestinationEntry />;
}
