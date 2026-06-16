import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from "recharts";
import { ChevronRight, ArrowRight, CheckCircle2, BarChart3, Database, Target, TrendingUp } from "lucide-react";

// --- Custom Hooks ---

function useCounter(end: number, duration: number = 2000, suffix: string = "", prefix: string = "") {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentCount = Math.floor(easeProgress * end);
      setCount(currentCount);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration, isVisible]);

  // Format with commas if large
  const formattedCount = count >= 1000 ? count.toLocaleString() : count.toString();
  // Handle float specifically for 3.12%
  const displayCount = end === 3.12 ? (count === 0 ? "0" : "3.12") : formattedCount;

  return { ref, displayValue: `${prefix}${displayCount}${suffix}` };
}

// --- Data for Charts ---

const segmentPurchaseData = [
  { name: "One-time", amount: 138.67 },
  { name: "Repeat", amount: 247.70 },
  { name: "Loyal", amount: 421.65 },
];

const japanAgricultureData = [
  { year: "2018", production: 105, area: 150, yield: 70 },
  { year: "2019", production: 104, area: 148, yield: 70 },
  { year: "2020", production: 102, area: 146, yield: 69 },
  { year: "2021", production: 100, area: 144, yield: 69 },
  { year: "2022", production: 101, area: 147, yield: 68 },
];

const cropGrowthData = [
  { name: "Wheat", growth: 8238 },
  { name: "Rice", growth: 5120 },
  { name: "Barley", growth: -1240 },
  { name: "Soybeans", growth: -2300 },
];

// --- Components ---

function NavBar() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="container mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="font-bold text-xl text-slate-900 tracking-tight cursor-pointer" onClick={() => scrollTo("home")}>
          SEOEUN SHIN
        </div>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
          <button data-testid="nav-home" onClick={() => scrollTo("home")} className="hover:text-primary transition-colors">Home</button>
          <button data-testid="nav-about" onClick={() => scrollTo("about")} className="hover:text-primary transition-colors">About</button>
          <button data-testid="nav-projects" onClick={() => scrollTo("projects")} className="hover:text-primary transition-colors">Projects</button>
          <button data-testid="nav-skills" onClick={() => scrollTo("skills")} className="hover:text-primary transition-colors">Skills</button>
          <button data-testid="nav-whyme" onClick={() => scrollTo("whyme")} className="hover:text-primary transition-colors">Why Me</button>
        </div>
        <div />
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 container mx-auto">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm">DATA ANALYST INTERN</h2>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
            신서은
          </h1>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto pt-4">
            데이터를 통해 문제를 발견하고, 분석 결과를 실제 의사결정으로 연결하여 하나의 스토리로 전달할 때 보람을 느낍니다. 마케팅 전략을 제시하기 위한 고객 분석과 CRM에 관심이 있으며, 비즈니스 문제를 데이터로 해결하는 과정을 좋아합니다.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 pt-4">
          <Badge variant="secondary" className="bg-primary-light text-primary hover:bg-primary-light/80 text-sm py-1.5 px-4 rounded-full border-none">SQL 및 Python 기반 데이터 분석</Badge>
          <Badge variant="secondary" className="bg-primary-light text-primary hover:bg-primary-light/80 text-sm py-1.5 px-4 rounded-full border-none">CRM 및 고객 행동 분석</Badge>
          <Badge variant="secondary" className="bg-primary-light text-primary hover:bg-primary-light/80 text-sm py-1.5 px-4 rounded-full border-none">PM 경험을 통한 커뮤니케이션 역량</Badge>
          <Badge variant="secondary" className="bg-primary-light text-primary hover:bg-primary-light/80 text-sm py-1.5 px-4 rounded-full border-none">비즈니스 인사이트 도출</Badge>
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500 font-medium pt-2">
          <span>SQL</span>
          <span className="text-slate-300">•</span>
          <span>MySQL (MariaDB)</span>
          <span className="text-slate-300">•</span>
          <span>Python</span>
          <span className="text-slate-300">•</span>
          <span>Excel</span>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">About</h2>
          <p className="text-lg text-slate-600">데이터로 문제를 해결하는 분석가를 지향합니다</p>
        </div>

        <div className="relative border-l-2 border-primary/20 ml-4 md:ml-0 md:pl-8 space-y-12">
          <div className="relative pl-8 md:pl-0">
            <div className="absolute w-4 h-4 bg-primary rounded-full -left-[41px] md:-left-[41px] top-1 border-4 border-slate-50"></div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">데이터사이언스 전공</h3>
            <p className="text-slate-600 leading-relaxed">SQL 및 Python 기반 데이터 분석 학습</p>
          </div>
          
          <div className="relative pl-8 md:pl-0">
            <div className="absolute w-4 h-4 bg-primary rounded-full -left-[41px] md:-left-[41px] top-1 border-4 border-slate-50"></div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">고객 행동 분석 및 CRM 관심</h3>
            <p className="text-slate-600 leading-relaxed">데이터 기반 마케팅 의사결정에 흥미</p>
          </div>

          <div className="relative pl-8 md:pl-0">
            <div className="absolute w-4 h-4 bg-primary rounded-full -left-[41px] md:-left-[41px] top-1 border-4 border-slate-50"></div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">경영학 복수전공</h3>
            <p className="text-slate-600 leading-relaxed">데이터로 문제를 해결하는 분석가 지향</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Projects</h2>
          <p className="text-lg text-slate-600">비즈니스 문제를 데이터로 정의하고 해결합니다</p>
        </div>

        <div className="space-y-32">
          {/* Project 1 */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
                CRM 마케팅 효율 향상을 위한 고객 세그먼트 분석 및 타겟 고객 발굴
              </h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-slate-600 border-slate-200">SQL</Badge>
                <Badge variant="outline" className="text-slate-600 border-slate-200">CRM</Badge>
                <Badge variant="outline" className="text-slate-600 border-slate-200">Customer Analytics</Badge>
                <Badge variant="outline" className="text-slate-600 border-slate-200">Customer Segmentation</Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { value: "96,096", label: "Customers Analyzed" },
                { value: "2,997", label: "Repeat Customers" },
                { value: "3.12%", label: "Repurchase Rate" },
                { value: "7,593", label: "High Potential Customers" },
              ].map((kpi) => (
                <Card key={kpi.label} className="border border-primary/15 bg-primary/5 shadow-none">
                  <CardContent className="p-5 text-center">
                    <div className="text-2xl md:text-3xl font-extrabold text-primary mb-1">{kpi.value}</div>
                    <div className="text-xs font-medium text-slate-500 leading-tight">{kpi.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-slate-50 border-none shadow-sm">
              <CardContent className="p-6 md:p-8 space-y-6">
                <p className="text-slate-700 text-lg leading-relaxed">
                  "신규 고객 확보보다 기존 고객의 재구매 유도가 더 비용 효율적이라는 가정 아래, 고객 행동 데이터를 분석하여 재구매 가능성이 높은 고객을 식별하고 CRM 마케팅 대상 고객을 정의하고자 하였다."
                </p>
                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <div className="flex items-start gap-4">
                    <span className="text-sm font-semibold text-slate-900 w-24 shrink-0">Data Used</span>
                    <span className="text-sm text-slate-600">customers · orders · order_items · order_reviews · order_payments</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-sm font-semibold text-slate-900 w-24 shrink-0">SQL Used</span>
                    <span className="text-sm text-slate-600">JOIN · GROUP BY · CASE WHEN · Subquery · CREATE TABLE AS · Customer Mart</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-16">
              {/* Q1 */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-light text-primary text-sm">Q1</span>
                    재구매율은 얼마나 되는가?
                  </h4>
                  <p className="text-sm font-medium text-slate-500 pl-10">Why: 고객 유지 전략이 필요한 수준인지 확인</p>
                </div>
                <div className="pl-10 space-y-6">
                  <div className="text-sm text-slate-600 flex items-center gap-2">
                    <Database className="w-4 h-4 text-primary" />
                    <span>Analysis: Customer Mart 구축 → 고객별 구매 이력 집계</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="shadow-sm">
                      <CardContent className="p-6 text-center">
                        <div className="text-3xl font-bold text-slate-900 mb-1">96,096</div>
                        <div className="text-sm text-slate-500">전체 고객</div>
                      </CardContent>
                    </Card>
                    <Card className="shadow-sm">
                      <CardContent className="p-6 text-center">
                        <div className="text-3xl font-bold text-slate-900 mb-1">2,997</div>
                        <div className="text-sm text-slate-500">재구매 고객</div>
                      </CardContent>
                    </Card>
                    <Card className="shadow-sm border-primary/20 bg-primary-light/30">
                      <CardContent className="p-6 text-center">
                        <div className="text-3xl font-bold text-primary mb-1">3.12%</div>
                        <div className="text-sm font-medium text-primary">재구매율</div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-start gap-3">
                    <div className="mt-0.5"><Target className="w-5 h-5 text-primary" /></div>
                    <div>
                      <span className="font-semibold text-slate-900 text-sm block mb-1">Insight</span>
                      <span className="text-slate-700">전체 고객의 96.88%가 첫 구매 이후 재구매하지 않는 것으로 나타났다.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Q2 */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-light text-primary text-sm">Q2</span>
                    어떤 고객이 더 가치 있는 고객인가?
                  </h4>
                  <p className="text-sm font-medium text-slate-500 pl-10">Why: 재구매 고객이 실제로 높은 가치를 가지는지 확인</p>
                </div>
                
                <div className="pl-10 space-y-6">
                  <div className="text-sm text-slate-600 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-primary" />
                    <span>Analysis: 고객 세그먼트 정의 (One-time / Repeat / Loyal)</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card className="shadow-sm">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm text-slate-500">고객 수 및 평균 리뷰 점수</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center py-2 border-b border-slate-100">
                            <span className="font-medium text-slate-900">One-time</span>
                            <div className="text-right">
                              <div className="font-semibold">92,507명</div>
                              <div className="text-xs text-slate-500">★ 4.10</div>
                            </div>
                          </div>
                          <div className="flex justify-between items-center py-2 border-b border-slate-100">
                            <span className="font-medium text-slate-900">Repeat</span>
                            <div className="text-right">
                              <div className="font-semibold">2,673명</div>
                              <div className="text-xs text-slate-500">★ 4.13</div>
                            </div>
                          </div>
                          <div className="flex justify-between items-center py-2">
                            <span className="font-medium text-primary">Loyal</span>
                            <div className="text-right">
                              <div className="font-semibold text-primary">240명</div>
                              <div className="text-xs text-primary/80">★ 4.34</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="shadow-sm">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm text-slate-500">세그먼트별 평균 구매 금액 ($)</CardTitle>
                      </CardHeader>
                      <CardContent className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={segmentPurchaseData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                            <Tooltip cursor={{ fill: '#F8FAFC' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            <Bar dataKey="amount" fill="#5B4BFF" radius={[4, 4, 0, 0]} maxBarSize={50} />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-start gap-3">
                    <div className="mt-0.5"><Target className="w-5 h-5 text-primary" /></div>
                    <div>
                      <span className="font-semibold text-slate-900 text-sm block mb-1">Insight</span>
                      <span className="text-slate-700">재구매 고객일수록 구매금액과 만족도가 높게 나타났다.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Q3 */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-light text-primary text-sm">Q3</span>
                    누구에게 CRM 캠페인을 진행해야 하는가?
                  </h4>
                  <p className="text-sm font-medium text-slate-500 pl-10">Why: 모든 고객에게 동일한 마케팅 비용을 사용할 수 없기 때문</p>
                </div>
                
                <div className="pl-10 space-y-6">
                  <div className="text-sm text-slate-600 flex items-center gap-2">
                    <Database className="w-4 h-4 text-primary" />
                    <span>Analysis: 1회 구매 고객 중 구매력이 높은 고객 탐색 (조건: 주문횟수=1, 총 구매금액 ≥ 300)</span>
                  </div>

                  <Card className="shadow-md border-primary/30 bg-primary/5">
                    <CardContent className="p-8 text-center">
                      <div className="text-5xl font-extrabold text-primary mb-2">7,593</div>
                      <div className="text-lg font-semibold text-slate-800">High Potential Customers</div>
                    </CardContent>
                  </Card>

                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-start gap-3">
                    <div className="mt-0.5"><Target className="w-5 h-5 text-primary" /></div>
                    <div>
                      <span className="font-semibold text-slate-900 text-sm block mb-1">Insight</span>
                      <span className="text-slate-700">이미 구매 경험과 구매력이 검증되었지만 재구매하지 않은 고객군으로 판단하였다.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Final Proposal & Takeaway */}
              <div className="pl-10 space-y-8 pt-8 border-t border-slate-200">
                <div>
                  <h5 className="font-bold text-slate-900 mb-4">Final Proposal</h5>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
                      <CheckCircle2 className="text-primary w-5 h-5 shrink-0" />
                      <span className="font-medium text-slate-800">재구매 쿠폰 제공</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
                      <CheckCircle2 className="text-primary w-5 h-5 shrink-0" />
                      <span className="font-medium text-slate-800">무료배송 프로모션</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
                      <CheckCircle2 className="text-primary w-5 h-5 shrink-0" />
                      <span className="font-medium text-slate-800">개인화 추천 상품 노출</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="shadow-sm bg-slate-50 border-none">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-slate-900 mb-1">3.12%</div>
                        <div className="text-xs text-slate-500 font-medium">재구매율</div>
                      </CardContent>
                    </Card>
                    <Card className="shadow-sm bg-slate-50 border-none">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-slate-900 mb-1">7,593</div>
                        <div className="text-xs text-slate-500 font-medium">High Potential Customer</div>
                      </CardContent>
                    </Card>
                    <Card className="shadow-sm bg-slate-50 border-none">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-slate-900 mb-1">240</div>
                        <div className="text-xs text-slate-500 font-medium">Loyal 고객</div>
                      </CardContent>
                    </Card>
                </div>

                <div className="bg-primary/5 border border-primary/20 p-6 rounded-xl">
                  <h5 className="font-bold text-primary mb-2 text-sm uppercase tracking-wider">Takeaway</h5>
                  <p className="text-slate-800 leading-relaxed font-medium">
                    "SQL을 이용해 데이터를 조회하는 수준을 넘어 Customer Mart를 구축하고, 고객 행동 데이터를 분석하여 실제 CRM 액션으로 연결하는 경험을 수행하였다."
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-slate-200"></div>

          {/* Project 2 */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
                SQL 기반 국가별 농업 생산성 및 성장률 비교 분석
              </h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-slate-600 border-slate-200">SQL</Badge>
                <Badge variant="outline" className="text-slate-600 border-slate-200">FAOSTAT</Badge>
                <Badge variant="outline" className="text-slate-600 border-slate-200">Data Analysis</Badge>
              </div>
            </div>

            <Card className="bg-slate-50 border-none shadow-sm">
              <CardContent className="p-6 md:p-8 space-y-6">
                <p className="text-slate-700 text-lg leading-relaxed">
                  "생산량이 많은 국가가 반드시 농업 경쟁력이 높은 국가일까? 단순 생산량 비교만으로는 국가 경쟁력을 설명하기 어렵다고 판단하였다. 따라서 생산량·생산성(Yield)·성장률(YoY)을 함께 분석하여 국가별 농업 특성을 비교하였다."
                </p>
                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <div className="flex items-start gap-4">
                    <span className="text-sm font-semibold text-slate-900 w-24 shrink-0">SQL Used</span>
                    <span className="text-sm text-slate-600">JOIN · SELF JOIN · VIEW · GROUP BY · HAVING</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-16">
              {/* Q1 */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-light text-primary text-sm">Q1</span>
                    일본의 주요 농업 지표는 어떻게 변화했는가?
                  </h4>
                  <p className="text-sm font-medium text-slate-500 pl-10">Why: 특정 국가의 농업 생산 구조를 이해하기 위해</p>
                </div>
                <div className="pl-10 space-y-6">
                  <div className="text-sm text-slate-600 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span>Analysis: Element별 연도 추세 분석</span>
                  </div>
                  
                  <Card className="shadow-sm">
                    <CardContent className="p-6 h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={japanAgricultureData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                          <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                          <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                          <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                          <Line type="monotone" dataKey="production" name="Production" stroke="#5B4BFF" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                          <Line type="monotone" dataKey="area" name="Area Harvested" stroke="#4338CA" strokeWidth={3} dot={{ r: 4 }} />
                          <Line type="monotone" dataKey="yield" name="Yield" stroke="#94A3B8" strokeWidth={3} dot={{ r: 4 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-start gap-3">
                    <div className="mt-0.5"><Target className="w-5 h-5 text-primary" /></div>
                    <div>
                      <span className="font-semibold text-slate-900 text-sm block mb-1">Insight</span>
                      <span className="text-slate-700">생산량만이 아닌 생산성과 경작지 규모도 함께 확인할 수 있었다.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Q2 */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-light text-primary text-sm">Q2</span>
                    한국 대비 중국과 일본의 생산성은 어느 수준인가?
                  </h4>
                  <p className="text-sm font-medium text-slate-500 pl-10">Why: 생산량보다 생산 효율성이 중요하다고 판단했기 때문</p>
                </div>
                
                <div className="pl-10 space-y-6">
                  <div className="text-sm text-slate-600 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-primary" />
                    <span>Analysis: 한국을 기준으로 생산성 비교</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="shadow-sm overflow-hidden">
                      <div className="bg-slate-50 py-3 px-4 border-b border-slate-100">
                        <span className="font-bold text-slate-800">China Wheat Yield</span>
                      </div>
                      <CardContent className="p-4 space-y-3">
                        <div className="flex justify-between items-end">
                          <div>
                            <div className="text-2xl font-bold text-slate-900">5,781</div>
                            <div className="text-xs text-slate-500">vs Korea: 4,460</div>
                          </div>
                          <div className="bg-primary/10 text-primary font-bold px-2 py-1 rounded text-sm">+29%</div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="shadow-sm overflow-hidden">
                      <div className="bg-slate-50 py-3 px-4 border-b border-slate-100">
                        <span className="font-bold text-slate-800">China Barley Yield</span>
                      </div>
                      <CardContent className="p-4 space-y-3">
                        <div className="flex justify-between items-end">
                          <div>
                            <div className="text-2xl font-bold text-slate-900">4,108</div>
                            <div className="text-xs text-slate-500">vs Korea: 2,618</div>
                          </div>
                          <div className="bg-primary/10 text-primary font-bold px-2 py-1 rounded text-sm">+56%</div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="shadow-sm overflow-hidden">
                      <div className="bg-slate-50 py-3 px-4 border-b border-slate-100">
                        <span className="font-bold text-slate-800">Japan Barley Yield</span>
                      </div>
                      <CardContent className="p-4 space-y-3">
                        <div className="flex justify-between items-end">
                          <div>
                            <div className="text-2xl font-bold text-slate-900">3,630</div>
                            <div className="text-xs text-slate-500">vs Korea: 2,618</div>
                          </div>
                          <div className="bg-primary/10 text-primary font-bold px-2 py-1 rounded text-sm">+39%</div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-start gap-3">
                    <div className="mt-0.5"><Target className="w-5 h-5 text-primary" /></div>
                    <div>
                      <span className="font-semibold text-slate-900 text-sm block mb-1">Insight</span>
                      <span className="text-slate-700">동일 품목이라도 국가별 생산성 차이가 존재하였다.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Q3 */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-light text-primary text-sm">Q3</span>
                    생산량과 경작지 규모를 함께 보면 무엇이 보이는가?
                  </h4>
                  <p className="text-sm font-medium text-slate-500 pl-10">Why: 규모 효과를 제거하고 실제 생산 효율을 파악하기 위해</p>
                </div>
                
                <div className="pl-10 space-y-6">
                  <div className="text-sm text-slate-600 flex items-center gap-2">
                    <Database className="w-4 h-4 text-primary" />
                    <span>Analysis: 국가별 View 생성 (V1_China, V2_Japan, V3_Korea)</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="shadow-sm border-t-4 border-t-slate-300">
                      <CardContent className="p-5">
                        <h5 className="font-bold text-lg text-slate-900 mb-4">China</h5>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-500">Production</span>
                            <span className="font-semibold text-slate-800">266M</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-500">Harvest Area</span>
                            <span className="font-semibold text-slate-800">28.5M</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="shadow-sm border-t-4 border-t-slate-300">
                      <CardContent className="p-5">
                        <h5 className="font-bold text-lg text-slate-900 mb-4">Japan</h5>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-500">Production</span>
                            <span className="font-semibold text-slate-800">10.1M</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-500">Harvest Area</span>
                            <span className="font-semibold text-slate-800">1.47M</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="shadow-sm border-t-4 border-t-slate-300">
                      <CardContent className="p-5">
                        <h5 className="font-bold text-lg text-slate-900 mb-4">Korea</h5>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-500">Production</span>
                            <span className="font-semibold text-slate-800">4.98M</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-500">Harvest Area</span>
                            <span className="font-semibold text-slate-800">0.79M</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-start gap-3">
                    <div className="mt-0.5"><Target className="w-5 h-5 text-primary" /></div>
                    <div>
                      <span className="font-semibold text-slate-900 text-sm block mb-1">Insight</span>
                      <span className="text-slate-700">생산량만 보면 중국이 압도적이지만, 경작지 규모까지 함께 고려해야 실제 생산성을 해석할 수 있었다.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Q4 */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-light text-primary text-sm">Q4</span>
                    어떤 작물이 가장 빠르게 성장하고 있는가?
                  </h4>
                  <p className="text-sm font-medium text-slate-500 pl-10">Why: 현재 규모보다 성장성이 미래 경쟁력을 설명할 수 있다고 판단했기 때문</p>
                </div>
                
                <div className="pl-10 space-y-6">
                  <div className="text-sm text-slate-600 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span>Analysis: SELF JOIN을 활용한 YoY 분석</span>
                  </div>

                  <Card className="shadow-sm">
                    <CardContent className="p-6 h-[250px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={cropGrowthData} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E2E8F0" />
                          <XAxis type="number" hide />
                          <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: '#334155', fontWeight: 500 }} width={80} />
                          <Tooltip cursor={{ fill: '#F8FAFC' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                          <Bar dataKey="growth" radius={4}>
                            {
                              cropGrowthData.map((entry, index) => (
                                <cell key={`cell-${index}`} fill={entry.growth > 0 ? '#5B4BFF' : '#94A3B8'} />
                              ))
                            }
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <div className="flex items-center gap-4 bg-white border border-slate-200 p-4 rounded-lg shadow-sm w-fit">
                    <span className="font-semibold text-slate-900">Wheat (2021-2022)</span>
                    <span className="text-slate-500 text-sm">26,324 <ArrowRight className="inline w-3 h-3 mx-1" /> 34,562</span>
                    <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-none">YoY Growth: +8,238</Badge>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-start gap-3">
                    <div className="mt-0.5"><Target className="w-5 h-5 text-primary" /></div>
                    <div>
                      <span className="font-semibold text-slate-900 text-sm block mb-1">Insight</span>
                      <span className="text-slate-700">생산량이 높은 작물과 성장성이 높은 작물은 반드시 일치하지 않았다.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Final Insight */}
              <div className="pl-10 space-y-8 pt-8 border-t border-slate-200">
                <div>
                  <h5 className="font-bold text-slate-900 mb-4">Final Insight</h5>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="border border-slate-200 shadow-sm">
                      <CardContent className="p-5">
                        <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center mb-3">
                          <span className="text-primary font-bold text-sm">01</span>
                        </div>
                        <p className="font-semibold text-slate-800 leading-snug">생산량만으로 경쟁력을 판단하기 어렵다</p>
                      </CardContent>
                    </Card>
                    <Card className="border border-slate-200 shadow-sm">
                      <CardContent className="p-5">
                        <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center mb-3">
                          <span className="text-primary font-bold text-sm">02</span>
                        </div>
                        <p className="font-semibold text-slate-800 leading-snug">생산성(Yield)이 국가 경쟁력을<br />더 잘 설명한다</p>
                      </CardContent>
                    </Card>
                    <Card className="border border-slate-200 shadow-sm">
                      <CardContent className="p-5">
                        <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center mb-3">
                          <span className="text-primary font-bold text-sm">03</span>
                        </div>
                        <p className="font-semibold text-slate-800 leading-snug">성장률(YoY)은 미래 경쟁력을 보여준다</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div>
                  <h5 className="font-bold text-slate-900 mb-4">Key Findings</h5>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { value: "+29%", label: "중국 vs 한국\n밀 생산성" },
                      { value: "+56%", label: "중국 vs 한국\n보리 생산성" },
                      { value: "+8,238", label: "한국 밀\n생산량 증가" },
                      { value: "3개국", label: "분석\n국가 수" },
                    ].map((kpi) => (
                      <Card key={kpi.label} className="border border-primary/15 bg-primary/5 shadow-none">
                        <CardContent className="p-5 text-center">
                          <div className="text-2xl md:text-3xl font-extrabold text-primary mb-1">{kpi.value}</div>
                          <div className="text-xs font-medium text-slate-500 leading-tight whitespace-pre-line">{kpi.label}</div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>

              {/* Takeaway */}
              <div className="pl-10 pt-4 border-t border-slate-200">
                <div className="bg-primary/5 border border-primary/20 p-6 rounded-xl">
                  <h5 className="font-bold text-primary mb-2 text-sm uppercase tracking-wider">Takeaway</h5>
                  <p className="text-slate-800 leading-relaxed font-medium">
                    "View 생성, Self Join, 비율 계산, YoY 분석을 활용하여 분석 목적에 맞는 SQL 활용 경험을 쌓을 수 있었다. 특히 데이터를 비교 가능한 형태로 가공하고, 분석 목적에 맞는 지표를 설계하는 경험을 할 수 있었다."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">SQL Skills</h2>
          <p className="text-lg text-slate-600">분석 목적에 맞는 SQL을 설계합니다</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="shadow-sm border-l-4 border-l-primary/60 border-y-0 border-r-0 rounded-l-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-slate-900">Data Extraction</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-slate-600 font-medium text-sm">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>SELECT</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>WHERE</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>ORDER BY</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-l-4 border-l-primary/60 border-y-0 border-r-0 rounded-l-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-slate-900">Aggregation</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-slate-600 font-medium text-sm">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>GROUP BY</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>HAVING</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-l-4 border-l-primary/60 border-y-0 border-r-0 rounded-l-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-slate-900">Join</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-slate-600 font-medium text-sm">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>INNER JOIN</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>LEFT JOIN</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>SELF JOIN</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-l-4 border-l-primary/60 border-y-0 border-r-0 rounded-l-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-slate-900">Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-slate-600 font-medium text-sm">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>CASE WHEN</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>Subquery</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>VIEW</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>Data Mart</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>YoY Analysis</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-8 bg-white border-t border-slate-200">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-slate-500 font-medium text-sm">
          신서은 · Data Analyst Intern Portfolio
        </div>
        <div className="text-slate-400 text-sm">
          seoeun0908@naver.com
        </div>
      </div>
    </footer>
  );
}

function WhyMeSection() {
  const cards = [
    {
      icon: <Database className="w-6 h-6 text-primary" />,
      title: <>SQL로 비즈니스 문제를 <br />해결합니다</>,
      desc: "단순 데이터 조회를 넘어 Customer Mart를 구축하고, 고객 행동 데이터를 분석하여 실제 CRM 액션으로 연결하는 경험을 수행했습니다.",
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-primary" />,
      title: <>데이터와 비즈니스를 함께 <br />이해합니다</>,
      desc: "데이터사이언스 전공과 경영학 복수전공을 통해 분석 결과를 단순 보고에 그치지 않고 비즈니스 의사결정 관점에서 해석하는 역량을 키웠습니다.",
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-primary" />,
      title: "협업을 통해 결과를 만듭니다",
      desc: "PM 경험을 바탕으로 다양한 구성원과 소통하며 문제를 정의하고 프로젝트를 추진한 경험이 있습니다.",
    },
  ];

  return (
    <section id="whyme" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Me</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            데이터를 분석하는 것을 넘어,<br />비즈니스 문제를 해결하기 위해 데이터를 활용합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Card key={card.title} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-7 space-y-4">
                <div className="w-11 h-11 rounded-xl bg-primary-light flex items-center justify-center">
                  {card.icon}
                </div>
                <h3 className="font-bold text-slate-900 text-lg leading-snug">{card.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{card.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-primary/20 selection:text-primary">
      <NavBar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <WhyMeSection />
      <Footer />
    </div>
  );
}