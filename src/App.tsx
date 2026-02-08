import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  BookOpen,
  Camera,
  Film,
  Smartphone,
  Layout,
  FolderOpen,
  Scissors,
  ArrowLeftRight,
  Type,
  Music,
  Palette,
  Upload,
  CheckCircle,
  Award,
  Star,
  Video,
  MonitorPlay,
  Layers,
  Sparkles,
  ClipboardCheck,
  Instagram,
  Youtube,
  Briefcase,
  TrendingUp,
  Menu,
  X,
  ChevronDown,
  Clock,
  Users,
  Zap,
} from "lucide-react";
import { cn } from "./utils/cn";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

// Module data
const modules = [
  {
    number: "01",
    title: "Video Editing Basics",
    points: [
      "Definition of video editing",
      "Use cases: YouTube, Reels, Ads",
      "Video formats: MP4, MOV, AVI",
      "Resolutions: HD, Full HD, 4K",
    ],
    icon: Camera,
    color: "from-violet-500 to-purple-600",
  },
  {
    number: "02",
    title: "Spring Application Interface",
    points: [
      "Interface overview",
      "Timeline, preview window, media bin",
      "Project setup steps",
    ],
    icon: Layout,
    color: "from-purple-500 to-indigo-600",
  },
  {
    number: "03",
    title: "Importing & Organizing Media",
    points: [
      "Import video, image, audio",
      "Media bin organization",
      "Naming & folders",
    ],
    icon: FolderOpen,
    color: "from-indigo-500 to-blue-600",
  },
  {
    number: "04",
    title: "Timeline & Basic Editing",
    points: [
      "Cut, trim, split",
      "Clip arrangement",
      "Avoid jump cuts",
    ],
    icon: Scissors,
    color: "from-blue-500 to-cyan-600",
  },
  {
    number: "05",
    title: "Transitions & Effects",
    points: [
      "Fade, slide, zoom",
      "When to use transitions",
      "Simple effects",
    ],
    icon: ArrowLeftRight,
    color: "from-cyan-500 to-teal-600",
  },
  {
    number: "06",
    title: "Text, Titles & Subtitles",
    points: [
      "Titles & subtitles",
      "Font selection",
      "Subtitle sync",
    ],
    icon: Type,
    color: "from-teal-500 to-emerald-600",
  },
  {
    number: "07",
    title: "Audio & Music",
    points: [
      "Background music",
      "Voice sync",
      "Audio levels & fades",
    ],
    icon: Music,
    color: "from-emerald-500 to-green-600",
  },
  {
    number: "08",
    title: "Color Correction & Grading",
    points: [
      "Brightness & contrast",
      "White balance",
      "Cinematic look",
    ],
    icon: Palette,
    color: "from-green-500 to-lime-600",
  },
  {
    number: "09",
    title: "Exporting & Optimization",
    points: [
      "YouTube, Instagram, TikTok settings",
      "Resolution & bitrate",
      "File size control",
    ],
    icon: Upload,
    color: "from-lime-500 to-yellow-600",
  },
  {
    number: "10",
    title: "Practice Projects & Outcome",
    points: [
      "Reel, vlog, promo projects",
      "Common mistakes",
      "Skills & career paths",
    ],
    icon: ClipboardCheck,
    color: "from-yellow-500 to-orange-600",
  },
];

const benefits = [
  { icon: Users, title: "Beginner-Friendly", desc: "No prior experience required" },
  { icon: Layers, title: "Project-Based Learning", desc: "Learn by creating real projects" },
  { icon: Briefcase, title: "Industry-Ready Skills", desc: "Prepare for professional work" },
  { icon: BookOpen, title: "Step-by-Step Teaching", desc: "Clear, structured lessons" },
];

const projects = [
  {
    title: "Instagram Reel",
    desc: "Create engaging short-form content",
    icon: Instagram,
    color: "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400",
  },
  {
    title: "YouTube Vlog",
    desc: "Edit professional long-form videos",
    icon: Youtube,
    color: "bg-gradient-to-br from-red-600 to-red-800",
  },
  {
    title: "Promo Video",
    desc: "Design compelling advertisements",
    icon: Video,
    color: "bg-gradient-to-br from-blue-600 to-indigo-700",
  },
];

export function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5A2D82] to-[#7B4BA3] flex items-center justify-center">
                <Film className="w-5 h-5 text-white" />
              </div>
              <span className="font-poppins font-bold text-xl text-gray-900">
                Spring<span className="text-[#5A2D82]">Edit</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {["Overview", "Modules", "Projects", "Outcome"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-gray-600 hover:text-[#5A2D82] font-medium transition-colors"
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("modules")}
                className="px-5 py-2.5 bg-[#5A2D82] text-white rounded-full font-medium hover:bg-[#3D1D5A] transition-colors"
              >
                Start Learning
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden mt-4 pb-4 border-t border-gray-100"
            >
              <div className="flex flex-col gap-3 pt-4">
                {["Overview", "Modules", "Projects", "Outcome"].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-gray-600 hover:text-[#5A2D82] font-medium text-left py-2"
                  >
                    {item}
                  </button>
                ))}
                <button
                  onClick={() => scrollToSection("modules")}
                  className="px-5 py-3 bg-[#5A2D82] text-white rounded-full font-medium hover:bg-[#3D1D5A] transition-colors mt-2"
                >
                  Start Learning
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#5A2D82]/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-purple-200/30 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-center lg:text-left"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 bg-[#5A2D82]/10 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-[#5A2D82]" />
                <span className="text-[#5A2D82] font-medium text-sm">Master Video Editing with Spring</span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="font-poppins text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
              >
                Video Editing
                <span className="block text-[#5A2D82]">Masterclass</span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-xl text-gray-600 mb-4 font-medium"
              >
                Using Spring Application
              </motion.p>

              <motion.p
                variants={fadeInUp}
                className="text-gray-500 text-lg mb-8 max-w-lg mx-auto lg:mx-0"
              >
                From Beginner to Confident Video Editor. Learn professional editing skills through hands-on projects and step-by-step guidance.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <button
                  onClick={() => scrollToSection("modules")}
                  className="px-8 py-4 bg-[#5A2D82] text-white rounded-full font-semibold hover:bg-[#3D1D5A] transition-all hover:shadow-lg hover:shadow-[#5A2D82]/25 flex items-center justify-center gap-2"
                >
                  <Play className="w-5 h-5" />
                  Start Learning
                </button>
                <button
                  onClick={() => scrollToSection("modules")}
                  className="px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-full font-semibold hover:border-[#5A2D82] hover:text-[#5A2D82] transition-all flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-5 h-5" />
                  View Modules
                </button>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="flex items-center gap-6 mt-10 justify-center lg:justify-start text-sm text-gray-500"
              >
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>10 Modules</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>Beginner Friendly</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  <span>Certificate</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Video editing illustration */}
              <div className="relative">
                <div className="bg-white rounded-2xl shadow-2xl shadow-gray-200/50 p-6 border border-gray-100">
                  {/* Timeline visualization */}
                  <div className="space-y-4">
                    {/* Preview window */}
                    <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#5A2D82]/20 to-purple-500/20" />
                      <Play className="w-16 h-16 text-white/80" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="h-1 bg-white/20 rounded-full">
                          <div className="h-full w-1/3 bg-[#5A2D82] rounded-full" />
                        </div>
                      </div>
                    </div>

                    {/* Timeline tracks */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 w-8">V1</span>
                        <div className="flex-1 h-8 bg-gradient-to-r from-[#5A2D82] to-purple-500 rounded-lg flex items-center px-3">
                          <Film className="w-4 h-4 text-white/80 mr-2" />
                          <span className="text-xs text-white/80">Main Video</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 w-8">V2</span>
                        <div className="flex-1 h-6 bg-gradient-to-r from-pink-500 to-rose-400 rounded-lg flex items-center px-3">
                          <Type className="w-3 h-3 text-white/80 mr-2" />
                          <span className="text-xs text-white/80">Title</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 w-8">A1</span>
                        <div className="flex-1 h-6 bg-gradient-to-r from-cyan-500 to-blue-400 rounded-lg flex items-center px-3">
                          <Music className="w-3 h-3 text-white/80 mr-2" />
                          <span className="text-xs text-white/80">Audio Track</span>
                        </div>
                      </div>
                    </div>

                    {/* Tools bar */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Scissors className="w-4 h-4 text-gray-600" />
                        </div>
                        <div className="w-8 h-8 rounded-lg bg-[#5A2D82] flex items-center justify-center">
                          <ArrowLeftRight className="w-4 h-4 text-white" />
                        </div>
                        <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Palette className="w-4 h-4 text-gray-600" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">00:02:34</span>
                        <div className="w-20 h-1 bg-gray-200 rounded-full">
                          <div className="w-1/3 h-full bg-[#5A2D82] rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -right-6 bg-white rounded-xl shadow-lg p-3 border border-gray-100"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">Video Exported!</span>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-3 border border-gray-100"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#5A2D82]/10 flex items-center justify-center">
                      <Zap className="w-4 h-4 text-[#5A2D82]" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">4K Quality</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-gray-400"
          >
            <span className="text-xs font-medium">Scroll to explore</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* Course Overview Section */}
      <section id="overview" className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span
              variants={fadeInUp}
              className="inline-block px-4 py-1.5 bg-[#5A2D82]/10 text-[#5A2D82] rounded-full text-sm font-medium mb-4"
            >
              Course Overview
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="font-poppins text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            >
              What You&apos;ll Learn
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-gray-600 text-lg max-w-2xl mx-auto"
            >
              Master the art of video editing with Spring Application through comprehensive, hands-on training
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Video,
                title: "What is Video Editing",
                desc: "Learn the fundamentals of video editing and its role in storytelling",
              },
              {
                icon: Smartphone,
                title: "Where It's Used",
                desc: "YouTube, Instagram Reels, TikTok, Ads, and professional content",
              },
              {
                icon: MonitorPlay,
                title: "Spring Application",
                desc: "Master the industry-standard editing software with confidence",
              },
              {
                icon: Award,
                title: "Learning Outcomes",
                desc: "Create professional videos ready for any platform or purpose",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border border-gray-100"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#5A2D82] to-[#7B4BA3] flex items-center justify-center mb-4">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-poppins font-semibold text-lg text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span
              variants={fadeInUp}
              className="inline-block px-4 py-1.5 bg-[#5A2D82]/10 text-[#5A2D82] rounded-full text-sm font-medium mb-4"
            >
              10 Comprehensive Modules
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="font-poppins text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            >
              Course Curriculum
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-gray-600 text-lg max-w-2xl mx-auto"
            >
              A structured learning path from basics to professional video editing
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {modules.map((module, index) => (
              <motion.div
                key={module.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#5A2D82]/20 hover:shadow-xl hover:shadow-[#5A2D82]/5 transition-all duration-300"
              >
                <div className="flex gap-5">
                  <div
                    className={cn(
                      "w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform",
                      module.color
                    )}
                  >
                    <module.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-bold text-[#5A2D82]/60">
                        Module {module.number}
                      </span>
                    </div>
                    <h3 className="font-poppins font-semibold text-xl text-gray-900 mb-3 group-hover:text-[#5A2D82] transition-colors">
                      {module.title}
                    </h3>
                    <ul className="space-y-2">
                      {module.points.map((point, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Course Section */}
      <section className="py-24 bg-gradient-to-br from-[#5A2D82] to-[#3D1D5A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span
              variants={fadeInUp}
              className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-medium mb-4"
            >
              Why Choose Us
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="font-poppins text-3xl sm:text-4xl font-bold mb-4"
            >
              Why This Course?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-white/70 text-lg max-w-2xl mx-auto"
            >
              Designed specifically for beginners who want to create professional videos
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                  <benefit.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-poppins font-semibold text-lg mb-2">{benefit.title}</h3>
                <p className="text-white/70 text-sm">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Projects Section */}
      <section id="projects" className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span
              variants={fadeInUp}
              className="inline-block px-4 py-1.5 bg-[#5A2D82]/10 text-[#5A2D82] rounded-full text-sm font-medium mb-4"
            >
              Hands-On Learning
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="font-poppins text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            >
              Practice Projects
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-gray-600 text-lg max-w-2xl mx-auto"
            >
              Apply your skills with real-world projects that build your portfolio
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100">
                  <div className={cn("h-48 flex items-center justify-center relative overflow-hidden", project.color)}>
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                    <project.icon className="w-16 h-16 text-white relative z-10 group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-poppins font-semibold text-xl text-gray-900 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-500 mb-4">{project.desc}</p>
                    <div className="flex items-center gap-2 text-[#5A2D82] font-medium text-sm">
                      <Play className="w-4 h-4" />
                      <span>Start Project</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Outcome Section */}
      <section id="outcome" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 bg-[#5A2D82]/10 text-[#5A2D82] rounded-full text-sm font-medium mb-4">
                Your Journey
              </span>
              <h2 className="font-poppins text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Final Outcome
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                By the end of this course, you&apos;ll have the skills and confidence to create professional-quality videos for any platform.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Star, title: "Professional Skills", desc: "Master video editing techniques used by industry professionals" },
                  { icon: TrendingUp, title: "Confidence Boost", desc: "Create content with confidence and creative freedom" },
                  { icon: Briefcase, title: "Career Opportunities", desc: "Open doors to freelancing and content creation careers" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 p-4 rounded-xl bg-gray-50 hover:bg-[#5A2D82]/5 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#5A2D82]/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-[#5A2D82]" />
                    </div>
                    <div>
                      <h3 className="font-poppins font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-[#5A2D82] to-[#3D1D5A] rounded-3xl p-8 text-white relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

                <div className="relative z-10 text-center">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-white/20 flex items-center justify-center">
                    <Award className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="font-poppins text-2xl font-bold mb-2">Certificate of Completion</h3>
                  <p className="text-white/70 mb-6">Awarded upon successful completion of all modules</p>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <p className="text-white/80 text-sm">
                      &ldquo;This course transformed my video editing skills. Highly recommended!&rdquo;
                    </p>
                    <p className="text-white/60 text-xs mt-2">— Sarah M., Content Creator</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-poppins text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Start Your Video Editing Journey?
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of students who have transformed their creative skills with our comprehensive masterclass.
            </p>
            <button
              onClick={() => scrollToSection("modules")}
              className="px-10 py-4 bg-[#5A2D82] text-white rounded-full font-semibold text-lg hover:bg-[#7B4BA3] transition-all hover:shadow-lg hover:shadow-[#5A2D82]/25 inline-flex items-center gap-2"
            >
              <Play className="w-5 h-5" />
              Enroll Now — It&apos;s Free
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5A2D82] to-[#7B4BA3] flex items-center justify-center">
                <Film className="w-5 h-5 text-white" />
              </div>
              <span className="font-poppins font-bold text-xl text-gray-900">
                Spring<span className="text-[#5A2D82]">Edit</span>
              </span>
            </div>

            <div className="flex items-center gap-6 text-gray-500">
              <a href="#" className="hover:text-[#5A2D82] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#5A2D82] transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#5A2D82] transition-colors">
                <MonitorPlay className="w-5 h-5" />
              </a>
            </div>

            <p className="text-gray-400 text-sm">
              © 2025 Video Editing Masterclass. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
