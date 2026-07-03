import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";

export function BackButton({ fallback = "/" }: { fallback?: string }) {
  const navigate = useNavigate();

  const goBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate(fallback);
  };

  return (
    <button
      type="button"
      onClick={goBack}
      className="mb-5 inline-flex items-center gap-2 rounded-full text-muted-foreground transition hover:text-foreground"
      style={{ fontSize: "0.875rem" }}
    >
      <ArrowLeft className="size-4" />
      Back
    </button>
  );
}
