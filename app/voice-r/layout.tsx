import type { Viewport } from "next";
import { VoiceLayout } from "@/components/VoiceLayout";

export const viewport: Viewport = { themeColor: "#090a09" };

export default function VoiceRLayout({ children }: { children: React.ReactNode }) {
  return <VoiceLayout slug="voice-r">{children}</VoiceLayout>;
}
