import Link from "next/link";
import {
  Cloud, Megaphone, TrendingUp, Database, Target, Users,
  Mail, Send, Zap, FileText, MessageCircle, Layers,
  Hash, Video, MessageSquare, Phone,
  CreditCard, BookOpen, DollarSign, Activity,
  HardDrive, Archive, Package, Package2, Table,
  GitBranch, GitMerge, Kanban, Triangle, BarChart2,
  ArrowRight,
} from "lucide-react";
import { INTEGRATIONS } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Cloud, Megaphone, TrendingUp, Database, Target, Users,
  Mail, Send, Zap, FileText, MessageCircle, Layers,
  Hash, Video, MessageSquare, Phone,
  CreditCard, BookOpen, DollarSign, Activity,
  HardDrive, Archive, Package, Package2, Table,
  GitBranch, GitMerge, Kanban, Triangle, BarChart2,
};

export function IntegrationsGrid() {
  const popular = INTEGRATIONS.filter((i) => i.popular).slice(0, 12);

  return (
    <section style={{ paddingTop: '96px', paddingBottom: '96px' }} id="integrations">
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 48px' }}>
        <div className="flex justify-center">
          <SectionHeading
            eyebrow="500+ Integrations"
            title="Connect your entire stack"
            description="Every tool your team uses. One automation platform to connect them all."
          />
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 mb-10 mt-4">
          {popular.map((integration) => {
            const Icon = ICON_MAP[integration.icon] || Cloud;
            return (
              <div
                key={integration.id}
                className="group will-change-transform hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                style={{
                  minWidth: '80px',
                  minHeight: '80px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  padding: '16px 8px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(108,71,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon className="w-7 h-7 text-violet-400" />
                </div>
                <span style={{ fontSize: '12px', color: '#8B8BA7', fontWeight: 500, textAlign: 'center', lineHeight: 1.3 }}>
                  {integration.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            href="/integrations"
            className="inline-flex items-center gap-2 text-violet-400 font-semibold hover:text-violet-300 transition-colors group"
          >
            View all 500+ integrations
            <ArrowRight className="w-4 h-4 will-change-transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
