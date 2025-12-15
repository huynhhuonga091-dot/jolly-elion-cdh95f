import React, { useState, useEffect, useRef } from "react";
import {
  FileText,
  Briefcase,
  CheckCircle,
  AlertTriangle,
  MessageSquare,
  Send,
  BarChart2,
  User,
  ArrowRight,
  RefreshCw,
  Star,
  Target,
  Award,
  ChevronRight,
  Upload,
  X,
  Image as ImageIcon,
  Lightbulb,
  Clock,
  Smile,
  Mail,
  BookOpen,
  ThumbsUp,
  Unlock,
  Zap,
  Activity,
  Check,
  XCircle,
  Edit3,
} from "lucide-react";

// --- DATA: 15 INTERVIEW SCENARIOS (3 PHASES) ---

const INTERVIEW_DATA = [
  // --- PHẦN 1: CÂU HỎI THÔNG THƯỜNG (GENERAL) ---
  {
    id: 1,
    category: "Khởi động",
    question: "Hãy giới thiệu ngắn gọn về bản thân bạn.",
    purpose: "Đánh giá khả năng tổng hợp thông tin và ấn tượng ban đầu.",
    hint: "Công thức: Tên/Tuổi -> Học vấn -> Kinh nghiệm nổi bật -> Tại sao ứng tuyển. Tránh kể chuyện đời tư dài dòng.",
    modelAnswer:
      "Em là [Tên], tốt nghiệp chuyên ngành [Ngành] tại [Trường]. Em có 2 năm kinh nghiệm làm [Vị trí] tại công ty A, với thế mạnh là [Kỹ năng chính]. Em ứng tuyển vào vị trí này vì muốn phát triển sâu hơn về [Lĩnh vực] trong môi trường chuyên nghiệp của công ty.",
    keyPoints: [
      "Tên/Trường",
      "Số năm kinh nghiệm",
      "Thành tích/Kỹ năng",
      "Lý do ứng tuyển",
    ],
    requiredKeywords: [
      "tốt nghiệp",
      "kinh nghiệm",
      "năm",
      "kỹ năng",
      "phát triển",
    ],
  },
  {
    id: 2,
    category: "Khởi động",
    question:
      "Tại sao bạn lại muốn rời bỏ công việc hiện tại (hoặc công ty cũ)?",
    purpose: "Kiểm tra thái độ tích cực và định hướng nghề nghiệp.",
    hint: "Không nói xấu công ty cũ. Tập trung vào việc 'muốn tìm thử thách mới' hoặc 'phù hợp hơn với định hướng tương lai'.",
    modelAnswer:
      "Em rất trân trọng thời gian ở công ty cũ. Tuy nhiên, em cảm thấy mình đã học hỏi đủ ở môi trường đó và muốn tìm kiếm một thử thách mới, nơi em có thể đóng góp nhiều hơn với kỹ năng [Kỹ năng] của mình, điều mà vị trí này đang yêu cầu.",
    keyPoints: ["Tích cực", "Không phàn nàn", "Hướng tới sự phát triển"],
    requiredKeywords: [
      "thử thách",
      "phát triển",
      "đóng góp",
      "môi trường",
      "cơ hội",
    ],
  },
  {
    id: 3,
    category: "Khởi động",
    question: "Điểm mạnh lớn nhất của bạn là gì?",
    purpose: "Xem xét sự phù hợp năng lực với JD.",
    hint: "Chọn 1 điểm mạnh liên quan trực tiếp đến công việc và đưa ra ví dụ chứng minh.",
    modelAnswer:
      "Điểm mạnh nhất của em là khả năng [Kỹ năng A]. Ví dụ trong dự án gần nhất, em đã áp dụng nó để giải quyết vấn đề [Vấn đề], giúp tiết kiệm 20% thời gian cho cả nhóm.",
    keyPoints: ["Kỹ năng liên quan JD", "Có ví dụ minh họa", "Kết quả cụ thể"],
    requiredKeywords: ["khả năng", "ví dụ", "kết quả", "giúp", "dự án"],
  },
  {
    id: 4,
    category: "Khởi động",
    question: "Điểm yếu của bạn là gì?",
    purpose: "Đánh giá sự thật thà và tinh thần cầu tiến.",
    hint: "Nêu một điểm yếu thật nhưng không 'chí mạng', kèm theo cách bạn đang khắc phục nó.",
    modelAnswer:
      "Trước đây em hơi yếu về tiếng Anh giao tiếp. Tuy nhiên, 6 tháng qua em đã tham gia khóa học online và hiện tại đã có thể đọc hiểu tài liệu cũng như giao tiếp cơ bản với đối tác.",
    keyPoints: [
      "Thừa nhận điểm yếu",
      "Hành động khắc phục",
      "Kết quả cải thiện",
    ],
    requiredKeywords: ["khắc phục", "cải thiện", "học", "đang", "thay đổi"],
  },
  {
    id: 5,
    category: "Khởi động",
    question: "Bạn biết gì về công ty chúng tôi?",
    purpose: "Kiểm tra sự nghiêm túc và tìm hiểu trước của ứng viên.",
    hint: "Nêu lĩnh vực hoạt động, sản phẩm chủ chốt, hoặc tin tức gần đây của công ty.",
    modelAnswer:
      "Em biết công ty mình là đơn vị dẫn đầu trong lĩnh vực [Lĩnh vực]. Em rất ấn tượng với sản phẩm [Sản phẩm] vừa ra mắt và văn hóa làm việc [Văn hóa] mà em tìm hiểu được trên website công ty.",
    keyPoints: ["Lĩnh vực/Sản phẩm", "Tin tức mới", "Văn hóa công ty"],
    requiredKeywords: [
      "lĩnh vực",
      "sản phẩm",
      "văn hóa",
      "tìm hiểu",
      "ấn tượng",
    ],
  },

  // --- PHẦN 2: CÂU HỎI ỨNG XỬ (BEHAVIORAL) ---
  {
    id: 6,
    category: "Ứng xử",
    question:
      "Hãy kể về một lần bạn gặp xung đột với đồng nghiệp và cách giải quyết.",
    purpose: "Đánh giá kỹ năng làm việc nhóm và giải quyết mâu thuẫn.",
    hint: "Dùng mô hình STAR (Situation - Task - Action - Result). Tập trung vào sự bình tĩnh và giải pháp.",
    modelAnswer:
      "Trong dự án X, em và một bạn Designer có bất đồng về ý tưởng. Thay vì tranh cãi, em đã mời bạn ấy ngồi lại, lắng nghe quan điểm của bạn và trình bày số liệu của mình. Cuối cùng, bọn em đã kết hợp ý tưởng của cả hai để tạo ra phương án tốt nhất.",
    keyPoints: ["Bình tĩnh", "Lắng nghe", "Giải pháp Win-Win"],
    requiredKeywords: [
      "lắng nghe",
      "giải quyết",
      "trao đổi",
      "kết quả",
      "nhóm",
    ],
  },
  {
    id: 7,
    category: "Ứng xử",
    question: "Bạn sẽ làm gì nếu trễ deadline một dự án quan trọng?",
    purpose: "Đánh giá tinh thần trách nhiệm và quản lý rủi ro.",
    hint: "Thông báo sớm, không đổ lỗi, đưa ra giải pháp khắc phục.",
    modelAnswer:
      "Nếu nhận thấy nguy cơ trễ, em sẽ báo ngay cho quản lý kèm theo lý do và tiến độ hiện tại. Em sẽ đề xuất giải pháp như làm thêm giờ hoặc xin thêm nguồn lực để giảm thiểu ảnh hưởng nhất có thể.",
    keyPoints: ["Thông báo sớm", "Chịu trách nhiệm", "Đề xuất giải pháp"],
    requiredKeywords: [
      "thông báo",
      "quản lý",
      "giải pháp",
      "trách nhiệm",
      "hoàn thành",
    ],
  },
  {
    id: 8,
    category: "Ứng xử",
    question: "Bạn xử lý thế nào khi khách hàng (hoặc sếp) phàn nàn gay gắt?",
    purpose: "Đánh giá khả năng chịu áp lực và EQ.",
    hint: "Lắng nghe -> Xin lỗi/Đồng cảm -> Đưa ra giải pháp.",
    modelAnswer:
      "Đầu tiên em sẽ bình tĩnh lắng nghe để hiểu rõ vấn đề và xin lỗi vì trải nghiệm không tốt. Sau đó, em sẽ tập trung vào việc đưa ra các phương án giải quyết ngay lập tức để làm hài lòng họ.",
    keyPoints: ["Bình tĩnh", "Xin lỗi/Đồng cảm", "Hành động ngay"],
    requiredKeywords: [
      "lắng nghe",
      "xin lỗi",
      "bình tĩnh",
      "giải quyết",
      "vấn đề",
    ],
  },
  {
    id: 9,
    category: "Ứng xử",
    question: "Hãy kể về một thất bại của bạn và bài học rút ra.",
    purpose: "Đánh giá khả năng học hỏi từ sai lầm.",
    hint: "Chọn một sai lầm trong quá khứ, thừa nhận nó và nhấn mạnh bài học.",
    modelAnswer:
      "Em từng làm mất dữ liệu khách hàng do quên sao lưu. Em đã nhận trách nhiệm, cố gắng khôi phục lại và từ đó về sau luôn thiết lập quy trình backup tự động hàng ngày. Em học được tính cẩn thận và tuân thủ quy trình.",
    keyPoints: ["Nhận lỗi", "Khắc phục", "Bài học kinh nghiệm"],
    requiredKeywords: [
      "bài học",
      "rút ra",
      "trách nhiệm",
      "khắc phục",
      "kinh nghiệm",
    ],
  },
  {
    id: 10,
    category: "Ứng xử",
    question: "Bạn làm gì khi không đồng ý với quyết định của cấp trên?",
    purpose: "Đánh giá tư duy phản biện và sự tôn trọng.",
    hint: "Góp ý riêng tư, dựa trên số liệu, nhưng cuối cùng vẫn tuân thủ quyết định chung.",
    modelAnswer:
      "Em sẽ xin gặp riêng sếp để trình bày quan điểm dựa trên số liệu em có. Tuy nhiên, nếu sếp vẫn giữ quyết định sau khi đã cân nhắc, em sẽ tôn trọng và nỗ lực hết mình để thực hiện quyết định đó vì lợi ích chung.",
    keyPoints: ["Góp ý riêng", "Dựa trên dữ liệu", "Tuân thủ tổ chức"],
    requiredKeywords: [
      "trao đổi",
      "quan điểm",
      "tôn trọng",
      "thực hiện",
      "quyết định",
    ],
  },

  // --- PHẦN 3: CẦU THỊ & QUYỀN LỢI (AMBITION & BENEFITS) ---
  {
    id: 11,
    category: "Cầu thị & Quyền lợi",
    question: "Bạn mong muốn mức lương bao nhiêu?",
    purpose: "Đàm phán. Thể hiện sự tự tin vào giá trị bản thân.",
    hint: "Đưa ra khoảng lương (Range) dựa trên thị trường và năng lực.",
    modelAnswer:
      "Dựa trên năng lực của bản thân và mức lương thị trường cho vị trí này, em mong muốn mức thu nhập trong khoảng 15 - 18 triệu Gross. Em sẵn sàng trao đổi thêm chi tiết dựa trên các phúc lợi khác.",
    keyPoints: ["Khoảng lương", "Cơ sở đưa ra", "Sẵn sàng thương lượng"],
    requiredKeywords: [
      "khoảng",
      "triệu",
      "thị trường",
      "năng lực",
      "gross/net",
    ],
  },
  {
    id: 12,
    category: "Cầu thị & Quyền lợi",
    question: "Bạn có kế hoạch gì trong 3-5 năm tới?",
    purpose: "Đánh giá sự gắn bó và tham vọng (Cầu thị).",
    hint: "Liên kết mục tiêu cá nhân với sự phát triển của công ty.",
    modelAnswer:
      "Trong 3 năm tới, em muốn trở thành một chuyên viên cao cấp trong lĩnh vực này. Em hy vọng có thể đồng hành cùng công ty trong các dự án lớn và sau 5 năm có thể đảm nhận vai trò quản lý team nhỏ để chia sẻ kinh nghiệm.",
    keyPoints: ["Lộ trình rõ ràng", "Gắn bó lâu dài", "Đóng góp cho cty"],
    requiredKeywords: [
      "mục tiêu",
      "trở thành",
      "phát triển",
      "quản lý",
      "đồng hành",
    ],
  },
  {
    id: 13,
    category: "Cầu thị & Quyền lợi",
    question: "Điều gì tạo động lực lớn nhất cho bạn trong công việc?",
    purpose: "Tìm hiểu động cơ (Tiền, Danh vọng, hay Học hỏi).",
    hint: "Nên cân bằng giữa thu nhập và sự phát triển bản thân.",
    modelAnswer:
      "Động lực lớn nhất của em là được nhìn thấy kết quả công việc tạo ra giá trị thực tế. Bên cạnh đó, môi trường làm việc cởi mở và cơ hội được học hỏi những công nghệ mới cũng là yếu tố giúp em gắn bó lâu dài.",
    keyPoints: ["Kết quả công việc", "Môi trường", "Sự học hỏi"],
    requiredKeywords: ["động lực", "giá trị", "kết quả", "học hỏi", "đam mê"],
  },
  {
    id: 14,
    category: "Cầu thị & Quyền lợi",
    question: "Bạn mong đợi điều gì ở môi trường làm việc mới?",
    purpose: "Đánh giá sự phù hợp văn hóa.",
    hint: "Nêu những yếu tố tích cực: Chuyên nghiệp, cởi mở, minh bạch.",
    modelAnswer:
      "Em mong muốn một môi trường làm việc minh bạch, nơi mọi người hỗ trợ lẫn nhau và đánh giá dựa trên hiệu quả công việc. Đặc biệt, em đánh giá cao các công ty có lộ trình đào tạo rõ ràng cho nhân viên.",
    keyPoints: ["Minh bạch", "Hỗ trợ", "Đào tạo/Phát triển"],
    requiredKeywords: [
      "môi trường",
      "chuyên nghiệp",
      "hỗ trợ",
      "cơ hội",
      "đào tạo",
    ],
  },
  {
    id: 15,
    category: "Cầu thị & Quyền lợi",
    question: "Bạn có câu hỏi nào cho chúng tôi không?",
    purpose: "CƠ HỘI VÀNG để thể hiện sự cầu thị. Đừng nói 'Không'.",
    hint: "Hỏi về: Lộ trình thăng tiến, văn hóa team, hoặc mục tiêu của công ty trong năm tới.",
    modelAnswer:
      "Dạ có ạ. Em muốn hỏi thêm về lộ trình phát triển cho vị trí này trong vòng 1 năm tới? Và công ty có những chương trình đào tạo nội bộ nào để nâng cao kỹ năng cho nhân viên không ạ?",
    keyPoints: ["Hỏi về công việc", "Hỏi về đào tạo", "Không chỉ hỏi về lương"],
    requiredKeywords: ["lộ trình", "đào tạo", "mục tiêu", "team", "phát triển"],
  },
];

// --- ALGORITHMS: DETERMINISTIC SCORING ---

const analyzeCVContent = (text) => {
  let score = 50; // Base score
  const strengths = [];
  const weaknesses = [];
  const suggestions = [];
  const lowerText = text.toLowerCase();

  // 1. Length Check
  if (text.length > 300) {
    score += 10;
    strengths.push("Độ dài CV phù hợp, chi tiết.");
  } else {
    weaknesses.push("CV còn hơi ngắn.");
    suggestions.push("Mở rộng mô tả kinh nghiệm làm việc.");
  }

  // 2. Contact Info
  if (/@/.test(text) || /\d{9,}/.test(text)) {
    score += 10;
    strengths.push("Có thông tin liên hệ đầy đủ.");
  } else {
    weaknesses.push("Thiếu thông tin liên hệ.");
    suggestions.push("Thêm email và SĐT.");
  }

  // 3. Sections
  const sections = [
    { key: ["kinh nghiệm", "experience"], name: "Kinh nghiệm" },
    { key: ["học vấn", "education"], name: "Học vấn" },
    { key: ["kỹ năng", "skill"], name: "Kỹ năng" },
  ];
  let sectionCount = 0;
  sections.forEach((sec) => {
    if (sec.key.some((k) => lowerText.includes(k))) {
      score += 10;
      sectionCount++;
    } else {
      suggestions.push(`Bổ sung mục "${sec.name}".`);
    }
  });
  if (sectionCount === 3) strengths.push("Cấu trúc đầy đủ các mục chính.");

  // 4. Metrics
  if (/\d+%|\d+ năm|\d+ dự án/.test(lowerText)) {
    score += 10;
    strengths.push("Có số liệu định lượng thành tích.");
  } else {
    weaknesses.push("Thiếu số liệu chứng minh.");
    suggestions.push("Thêm con số (VD: tăng 20%) vào thành tích.");
  }

  return { score: Math.min(score, 100), strengths, weaknesses, suggestions };
};

const analyzeJobMatch = (cvText, jdText) => {
  const commonSkills = [
    "react",
    "node",
    "javascript",
    "python",
    "java",
    "html",
    "css",
    "sql",
    "excel",
    "word",
    "giao tiếp",
    "teamwork",
    "quản lý",
    "tiếng anh",
    "seo",
    "marketing",
    "sales",
  ];
  const cvLower = cvText.toLowerCase();
  const jdLower = jdText.toLowerCase();

  const requiredSkills = commonSkills.filter((skill) =>
    jdLower.includes(skill)
  );

  if (requiredSkills.length === 0) {
    return {
      score: 50,
      matchedSkills: [],
      missingSkills: [],
      advice: "JD chưa rõ ràng các từ khóa kỹ năng.",
      isGeneric: true,
    };
  }

  const matchedSkills = requiredSkills.filter((skill) =>
    cvLower.includes(skill)
  );
  const missingSkills = requiredSkills.filter(
    (skill) => !cvLower.includes(skill)
  );
  const matchPercentage = Math.round(
    (matchedSkills.length / requiredSkills.length) * 100
  );

  let advice =
    matchPercentage >= 70
      ? "Hồ sơ rất phù hợp!"
      : "Cần bổ sung thêm kỹ năng còn thiếu.";

  return {
    score: matchPercentage,
    matchedSkills: matchedSkills.map(
      (s) => s.charAt(0).toUpperCase() + s.slice(1)
    ),
    missingSkills: missingSkills.map(
      (s) => s.charAt(0).toUpperCase() + s.slice(1)
    ),
    advice,
    isGeneric: false,
  };
};

// --- Components ---

const Button = ({
  children,
  onClick,
  variant = "primary",
  className = "",
  disabled = false,
}) => {
  const baseStyle =
    "px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2";
  const variants = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30",
    secondary: "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${
        disabled ? "opacity-50" : ""
      } ${className}`}
    >
      {children}
    </button>
  );
};

const Card = ({ children, className = "" }) => (
  <div
    className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${className}`}
  >
    {children}
  </div>
);

const ProgressBar = ({ value }) => (
  <div className="w-full bg-gray-200 rounded-full h-2.5">
    <div
      className="bg-blue-600 h-2.5 rounded-full transition-all duration-1000"
      style={{ width: `${value}%` }}
    ></div>
  </div>
);

// --- Main Application ---

export default function App() {
  const [activeTab, setActiveTab] = useState("input");
  const [cvText, setCvText] = useState("");
  const [jdText, setJdText] = useState("");

  const [cvFile, setCvFile] = useState(null);
  const [jdFile, setJdFile] = useState(null);
  const [cvPreview, setCvPreview] = useState(null);
  const [jdPreview, setJdPreview] = useState(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const cvFileInputRef = useRef(null);
  const jdFileInputRef = useRef(null);

  const [analysisResult, setAnalysisResult] = useState(null);
  const [matchResult, setMatchResult] = useState(null);

  const [messages, setMessages] = useState([]);
  const [currentInput, setCurrentInput] = useState("");
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () =>
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(() => scrollToBottom(), [messages, isTyping]);

  // --- Logic ---

  const handleFileUpload = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;
    if (type === "cv") {
      setCvFile(file);
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => setCvPreview(reader.result);
        reader.readAsDataURL(file);
      } else setCvPreview(null);
    } else {
      setJdFile(file);
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => setJdPreview(reader.result);
        reader.readAsDataURL(file);
      } else setJdPreview(null);
    }
  };

  const clearFile = (type) => {
    if (type === "cv") {
      setCvFile(null);
      setCvPreview(null);
      if (cvFileInputRef.current) cvFileInputRef.current.value = "";
    } else {
      setJdFile(null);
      setJdPreview(null);
      if (jdFileInputRef.current) jdFileInputRef.current.value = "";
    }
  };

  const handleAnalyze = () => {
    if (!cvText && !cvFile) {
      alert("Vui lòng nhập CV.");
      return;
    }
    setIsAnalyzing(true);
    setTimeout(() => {
      const mockContent =
        "Họ tên: Nguyễn Văn A. Email: test@email.com. Kinh nghiệm: 2 năm ReactJS. Học vấn: ĐH. Kỹ năng: JS, HTML, CSS, Teamwork.";
      const content = cvFile ? mockContent : cvText;

      setAnalysisResult(analyzeCVContent(content));
      if (jdText || jdFile) {
        const jdContent = jdFile
          ? "Yêu cầu: ReactJS, NodeJS, tiếng Anh, giao tiếp, teamwork."
          : jdText;
        setMatchResult(analyzeJobMatch(content, jdContent));
      }
      setIsAnalyzing(false);
      setActiveTab("analyze");
    }, 1500);
  };

  const startInterview = () => {
    setInterviewStarted(true);
    setCurrentQuestionIndex(0);
    setMessages([{ sender: "bot", type: "question", data: INTERVIEW_DATA[0] }]);
  };

  const handleSendMessage = () => {
    if (!currentInput.trim()) return;

    const newMessages = [...messages, { sender: "user", text: currentInput }];
    setMessages(newMessages);
    setCurrentInput("");
    setIsTyping(true);
    setShowHint(false);

    setTimeout(() => {
      const currentQ = INTERVIEW_DATA[currentQuestionIndex];
      const nextIndex = currentQuestionIndex + 1;

      const lowerInput = currentInput.toLowerCase();

      // Calculate Score
      let score = 0;
      const lengthScore = Math.min(currentInput.length / 20, 3); // Max 3 pts length
      const foundKeywords = currentQ.requiredKeywords.filter((kw) =>
        lowerInput.includes(kw)
      );
      const keywordScore =
        (foundKeywords.length / currentQ.requiredKeywords.length) * 7; // Max 7 pts keywords
      score = Math.min(Math.round(lengthScore + keywordScore), 10);
      if (score < 3) score = 3;

      // Construct Detailed Correction/Advice
      const missingKeywords = currentQ.requiredKeywords.filter(
        (kw) => !lowerInput.includes(kw)
      );
      let advice = "";

      if (score >= 9)
        advice = "Xuất sắc! Câu trả lời đầy đủ ý và thể hiện thái độ rất tốt.";
      else if (score >= 7)
        advice = `Khá tốt. Tuy nhiên, bạn nên bổ sung thêm các từ khóa: "${missingKeywords
          .slice(0, 3)
          .join(", ")}" để câu trả lời thuyết phục hơn.`;
      else
        advice = `Câu trả lời còn sơ sài. Hãy thử dùng cấu trúc câu trong phần Gợi ý bên dưới và đảm bảo nhắc đến: "${missingKeywords.join(
          ", "
        )}".`;

      const feedbackData = {
        score,
        foundKeywords,
        missingKeywords,
        advice,
        originalQuestion: currentQ,
      };

      const updatedMessages = [
        ...newMessages,
        { sender: "bot", type: "feedback", data: feedbackData },
      ];

      if (nextIndex < INTERVIEW_DATA.length) {
        updatedMessages.push({
          sender: "bot",
          type: "question",
          data: INTERVIEW_DATA[nextIndex],
        });
        setCurrentQuestionIndex(nextIndex);
      } else {
        updatedMessages.push({
          sender: "bot",
          type: "text",
          text: "Chúc mừng bạn đã hoàn thành 15 câu hỏi phỏng vấn chuyên sâu! Hãy xem lại các gợi ý để hoàn thiện kỹ năng của mình nhé.",
        });
      }

      setMessages(updatedMessages);
      setIsTyping(false);
    }, 1500);
  };

  // --- Renders ---

  const renderMessage = (msg, idx) => {
    if (msg.sender === "user") {
      return (
        <div key={idx} className="flex justify-end animate-fade-in mb-4">
          <div className="bg-blue-600 text-white p-3 rounded-xl rounded-br-none max-w-[85%] shadow-md">
            <p className="text-sm leading-relaxed">{msg.text}</p>
          </div>
        </div>
      );
    }

    if (msg.type === "question") {
      return (
        <div
          key={idx}
          className="flex justify-start animate-fade-in w-full mb-4"
        >
          <div className="w-full max-w-[95%]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <MessageSquare size={16} />
              </div>
              <span className="font-bold text-gray-700 text-sm">
                Nhà tuyển dụng AI
              </span>
            </div>
            <div className="bg-white border border-blue-100 p-5 rounded-xl shadow-sm rounded-tl-none relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-bl-xl">
                Câu {msg.data.id}/15 - {msg.data.category}
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-2 mt-2">
                {msg.data.question}
              </h3>
              <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 p-2 rounded mt-2">
                <Target size={14} className="text-blue-500" />{" "}
                <span>Mục đích: {msg.data.purpose}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (msg.type === "feedback") {
      const { score, advice, originalQuestion } = msg.data;
      const scoreColor =
        score >= 8
          ? "text-green-600"
          : score >= 5
          ? "text-yellow-600"
          : "text-red-600";

      return (
        <div
          key={idx}
          className="flex justify-start animate-fade-in w-full mb-4"
        >
          <div className="w-full max-w-[95%] pl-10">
            <div className="bg-gray-50 border border-gray-200 p-5 rounded-xl space-y-4">
              <div className="flex justify-between items-center bg-white p-3 rounded-lg border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className={`text-2xl font-black ${scoreColor}`}>
                    {score}/10
                  </div>
                  <span className="text-xs font-bold text-gray-500 uppercase">
                    Điểm đánh giá
                  </span>
                </div>
                {score >= 8 && (
                  <Zap size={20} className="text-yellow-500 fill-yellow-500" />
                )}
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-blue-700 text-sm flex items-center gap-2">
                  <Edit3 size={14} /> Nhận xét & Sửa lỗi:
                </h4>
                <p className="text-sm text-gray-700 italic bg-blue-50 p-3 rounded-lg border border-blue-100">
                  "{advice}"
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-green-700 text-sm flex items-center gap-2">
                  <CheckCircle size={14} /> Gợi ý trả lời mẫu (Sửa lại):
                </h4>
                <div className="bg-white p-4 rounded-lg border border-green-200 text-sm leading-relaxed text-gray-700 shadow-sm relative">
                  <div className="absolute top-2 right-2 text-[10px] font-bold bg-green-100 text-green-800 px-2 py-0.5 rounded">
                    MODEL ANSWER
                  </div>
                  "{originalQuestion.modelAnswer}"
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        key={idx}
        className="flex justify-start animate-fade-in max-w-[85%] mb-4"
      >
        <div className="bg-gray-100 text-gray-700 p-3 rounded-xl rounded-tl-none text-sm">
          {msg.text}
        </div>
      </div>
    );
  };

  const renderSidebar = () => (
    <div className="w-full md:w-64 bg-white border-r border-gray-200 p-4 flex flex-col gap-2 h-auto md:h-screen sticky top-0 z-10">
      <div className="flex items-center gap-2 mb-8 px-2 mt-2">
        <div className="bg-blue-600 p-2 rounded-lg">
          <FileText className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-gray-800">CV Coach Pro</h1>
      </div>
      <nav className="flex flex-col gap-1">
        {[
          { id: "input", icon: User, label: "Nhập Hồ Sơ" },
          { id: "analyze", icon: BarChart2, label: "Phân Tích CV" },
          { id: "match", icon: Target, label: "So Khớp JD" },
          { id: "interview", icon: MessageSquare, label: "Luyện Phỏng Vấn" },
          { id: "tips", icon: BookOpen, label: "Cẩm Nang" },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            disabled={
              (item.id === "analyze" && !analysisResult) ||
              (item.id === "match" && !matchResult)
            }
            className={`p-3 rounded-lg text-left flex items-center gap-3 transition-colors ${
              activeTab === item.id
                ? "bg-blue-50 text-blue-700 font-medium"
                : "text-gray-600 hover:bg-gray-50"
            } ${
              (item.id === "analyze" && !analysisResult) ||
              (item.id === "match" && !matchResult)
                ? "opacity-50"
                : ""
            }`}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="mt-auto p-4 bg-blue-50 rounded-xl">
        <h3 className="text-sm font-semibold text-blue-800 mb-1">Mẹo nhanh</h3>
        <p className="text-xs text-blue-600 mb-2">
          15 câu hỏi mới đã được cập nhật!
        </p>
      </div>
    </div>
  );

  const renderInputSection = () => (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Bắt đầu hành trình nâng cấp hồ sơ
        </h2>
        <p className="text-gray-600">
          Dán nội dung hoặc tải lên file CV và JD để AI phân tích.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-700 flex items-center gap-2">
              <User size={20} className="text-blue-500" /> CV của bạn
            </h3>
            <div className="flex gap-2">
              <input
                type="file"
                ref={cvFileInputRef}
                onChange={(e) => handleFileUpload(e, "cv")}
                className="hidden"
                accept=".pdf,.doc,.docx,.txt,image/*"
              />
              <button
                onClick={() =>
                  !cvFile ? cvFileInputRef.current.click() : clearFile("cv")
                }
                className={`text-xs flex items-center gap-1 px-2 py-1.5 rounded transition-colors ${
                  !cvFile
                    ? "text-blue-600 bg-blue-50"
                    : "text-red-600 bg-red-50"
                }`}
              >
                {!cvFile ? (
                  <>
                    <Upload size={14} /> Tải File
                  </>
                ) : (
                  <>
                    <X size={14} /> Xóa
                  </>
                )}
              </button>
            </div>
          </div>
          {cvFile ? (
            <div className="w-full h-64 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center p-4 relative">
              <FileText size={48} className="text-blue-400 mb-3" />
              <p className="font-medium text-gray-700 text-center break-all px-4">
                {cvFile.name}
              </p>
            </div>
          ) : (
            <textarea
              value={cvText}
              onChange={(e) => setCvText(e.target.value)}
              placeholder="Dán nội dung CV..."
              className="w-full h-64 p-4 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 resize-none text-sm"
            />
          )}
        </Card>
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-700 flex items-center gap-2">
              <Briefcase size={20} className="text-purple-500" /> JD
            </h3>
            <div className="flex gap-2">
              <input
                type="file"
                ref={jdFileInputRef}
                onChange={(e) => handleFileUpload(e, "jd")}
                className="hidden"
                accept=".pdf,.doc,.docx,.txt,image/*"
              />
              <button
                onClick={() =>
                  !jdFile ? jdFileInputRef.current.click() : clearFile("jd")
                }
                className={`text-xs flex items-center gap-1 px-2 py-1.5 rounded transition-colors ${
                  !jdFile
                    ? "text-purple-600 bg-purple-50"
                    : "text-red-600 bg-red-50"
                }`}
              >
                {!jdFile ? (
                  <>
                    <Upload size={14} /> Tải File
                  </>
                ) : (
                  <>
                    <X size={14} /> Xóa
                  </>
                )}
              </button>
            </div>
          </div>
          {jdFile ? (
            <div className="w-full h-64 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center p-4 relative">
              <Briefcase size={48} className="text-purple-400 mb-3" />
              <p className="font-medium text-gray-700 text-center break-all px-4">
                {jdFile.name}
              </p>
            </div>
          ) : (
            <textarea
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Dán nội dung JD..."
              className="w-full h-64 p-4 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-purple-500 resize-none text-sm"
            />
          )}
        </Card>
      </div>
      <div className="flex justify-end pt-4">
        <Button
          onClick={handleAnalyze}
          disabled={isAnalyzing || (!cvText && !cvFile)}
          className="w-full md:w-auto text-lg px-8 py-3"
        >
          {isAnalyzing ? (
            <>
              <RefreshCw className="animate-spin" size={20} /> Đang phân tích...
            </>
          ) : (
            <>
              Phân Tích <ArrowRight size={20} />
            </>
          )}
        </Button>
      </div>
    </div>
  );

  const renderAnalysis = () => (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-6 items-stretch">
        <Card className="p-6 md:w-1/3 flex flex-col items-center justify-center bg-gradient-to-b from-blue-600 to-blue-800 text-white">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="rgba(255, 255, 255, 0.2)"
                strokeWidth="2"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeDasharray={`${analysisResult.score}, 100`}
                className="animate-progress"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-bold">{analysisResult.score}</span>
              <span className="text-sm opacity-80">Điểm</span>
            </div>
          </div>
          <h3 className="mt-4 text-xl font-bold">Chất lượng CV</h3>
          <p className="text-center text-blue-100 text-sm mt-2">
            {analysisResult.score >= 80
              ? "Rất ấn tượng!"
              : "Cần cải thiện thêm."}
          </p>
        </Card>
        <Card className="p-6 md:w-2/3">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Award className="text-yellow-500" /> Lời khuyên cải thiện
          </h3>
          <ul className="space-y-3">
            {analysisResult.suggestions.map((sug, idx) => (
              <li
                key={idx}
                className="flex gap-3 items-start bg-yellow-50 p-3 rounded-lg border border-yellow-100"
              >
                <div className="mt-0.5 min-w-[20px]">
                  <Star size={18} className="text-yellow-600" />
                </div>
                <span className="text-gray-700 text-sm">{sug}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 border-t-4 border-t-green-500">
          <h3 className="font-bold text-green-700 mb-4 flex items-center gap-2">
            <CheckCircle size={20} /> Điểm mạnh
          </h3>
          <ul className="space-y-2">
            {analysisResult.strengths.map((item, idx) => (
              <li
                key={idx}
                className="flex items-center gap-2 text-gray-600 text-sm"
              >
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>{" "}
                {item}
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-6 border-t-4 border-t-red-500">
          <h3 className="font-bold text-red-700 mb-4 flex items-center gap-2">
            <AlertTriangle size={20} /> Điểm cần khắc phục
          </h3>
          <ul className="space-y-2">
            {analysisResult.weaknesses.map((item, idx) => (
              <li
                key={idx}
                className="flex items-center gap-2 text-gray-600 text-sm"
              >
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>{" "}
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );

  const renderJobFit = () => (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-end mb-2">
          <h2 className="text-xl font-bold text-gray-800">
            Độ phù hợp với công việc
          </h2>
          <span className="text-2xl font-bold text-blue-600">
            {matchResult.score}%
          </span>
        </div>
        <ProgressBar value={matchResult.score} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-bold text-gray-800 mb-4 text-green-700 flex items-center gap-2">
            <CheckCircle size={18} /> Kỹ năng ĐÃ KHỚP
          </h3>
          {matchResult.matchedSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {matchResult.matchedSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 italic">
              Chưa tìm thấy kỹ năng nào khớp.
            </p>
          )}
        </Card>

        <Card className="p-6">
          <h3 className="font-bold text-gray-800 mb-4 text-red-600 flex items-center gap-2">
            <XCircle size={18} /> Kỹ năng CÒN THIẾU
          </h3>
          {matchResult.missingSkills.length > 0 ? (
            <>
              <p className="text-sm text-gray-500 mb-4">
                Các từ khóa này có trong JD nhưng không thấy trong CV của bạn:
              </p>
              <div className="flex flex-wrap gap-2">
                {matchResult.missingSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-sm font-medium border border-red-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </>
          ) : (
            <p className="text-sm text-green-600 italic">
              Tuyệt vời! Bạn không thiếu kỹ năng chính nào.
            </p>
          )}
        </Card>
      </div>

      <Card className="p-6 bg-blue-50 border-blue-100">
        <h3 className="font-bold text-blue-800 mb-2">Lời khuyên chi tiết:</h3>
        <p className="text-gray-700 text-sm">{matchResult.advice}</p>
      </Card>
    </div>
  );

  const renderTips = () => (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-10">
      <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
          <Lightbulb className="text-yellow-600" size={28} /> Cẩm nang Phỏng vấn
        </h2>
        <p className="text-gray-600">
          Những lưu ý "vàng" giúp bạn tự tin và ghi điểm tuyệt đối trong mắt nhà
          tuyển dụng.
        </p>
      </div>

      <div className="space-y-6">
        <Card className="p-6 border-l-4 border-l-blue-500 shadow-md">
          <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
            <Clock size={20} /> Trước buổi phỏng vấn (Chuẩn bị)
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold text-blue-700">
                Nghiên cứu & Kiến thức
              </h4>
              <ul className="space-y-2 text-sm text-gray-600 list-disc list-inside">
                <li>
                  Tìm hiểu kỹ về sản phẩm, văn hóa và đối thủ của công ty.
                </li>
                <li>Đọc kỹ lại JD để nắm rõ yêu cầu công việc.</li>
                <li>Chuẩn bị sẵn câu trả lời cho các câu hỏi phổ biến.</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-blue-700">
                Hậu cần & Trang phục
              </h4>
              <ul className="space-y-2 text-sm text-gray-600 list-disc list-inside">
                <li>
                  Chọn trang phục lịch sự, chuyên nghiệp (Business Casual).
                </li>
                <li>In sẵn 2-3 bản CV cứng (nếu phỏng vấn offline).</li>
                <li>
                  Kiểm tra Camera, Mic, Wifi 30 phút trước giờ (nếu online).
                </li>
                <li>Đến sớm hoặc online sớm ít nhất 10-15 phút.</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Trong phỏng vấn */}
        <Card className="p-6 border-l-4 border-l-green-500 shadow-md">
          <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
            <Smile size={20} /> Trong buổi phỏng vấn (Thực hiện)
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="font-semibold text-gray-700 mb-2">
                Thái độ & Ngôn ngữ cơ thể
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex gap-2 items-start">
                  <CheckCircle size={14} className="mt-1 text-green-500" /> Luôn
                  mỉm cười và duy trì giao tiếp mắt (Eye contact).
                </li>
                <li className="flex gap-2 items-start">
                  <CheckCircle size={14} className="mt-1 text-green-500" /> Ngồi
                  thẳng lưng, thể hiện sự tự tin nhưng không kiêu ngạo.
                </li>
                <li className="flex gap-2 items-start">
                  <CheckCircle size={14} className="mt-1 text-green-500" /> Lắng
                  nghe kỹ câu hỏi, không ngắt lời người phỏng vấn.
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-gray-700 mb-2">
                Nội dung trả lời
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex gap-2 items-start">
                  <CheckCircle size={14} className="mt-1 text-green-500" /> Trả
                  lời trọng tâm, ngắn gọn, súc tích (1-2 phút/câu).
                </li>
                <li className="flex gap-2 items-start">
                  <CheckCircle size={14} className="mt-1 text-green-500" />{" "}
                  Trung thực về những gì mình biết và chưa biết.
                </li>
                <li className="flex gap-2 items-start">
                  <CheckCircle size={14} className="mt-1 text-green-500" />{" "}
                  <strong>Quan trọng:</strong> Hãy chuẩn bị câu hỏi ngược lại
                  cho NTD.
                </li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Sau phỏng vấn */}
        <Card className="p-6 border-l-4 border-l-purple-500 shadow-md">
          <h3 className="text-xl font-bold text-purple-800 mb-4 flex items-center gap-2">
            <Mail size={20} /> Sau buổi phỏng vấn (Kết thúc)
          </h3>
          <div className="space-y-4">
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-bold text-purple-700 mb-1">
                Gửi thư cảm ơn (Thank-you Letter)
              </h4>
              <p className="text-sm text-gray-600 mb-2">
                Gửi email cảm ơn trong vòng 24h sau buổi phỏng vấn. Đây là cơ
                hội để bạn nhắc lại sự quan tâm của mình và tạo ấn tượng chuyên
                nghiệp.
              </p>
              <div className="text-xs bg-white p-2 rounded border border-purple-100 text-gray-500 italic">
                "Cảm ơn anh/chị [Tên] đã dành thời gian phỏng vấn em hôm nay. Em
                rất ấn tượng với [Điều gì đó về công ty]..."
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Tự đánh giá lại buổi phỏng vấn: Những câu hỏi nào mình trả lời
                  chưa tốt?
                </li>
                <li>
                  Nếu sau 1 tuần chưa có phản hồi, hãy gửi email hỏi thăm
                  (Follow-up) lịch sự.
                </li>
              </ul>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Thông báo cho người tham chiếu (Reference) nếu NTD yêu cầu.
                </li>
                <li>Giữ thái độ chuyên nghiệp dù kết quả là Đậu hay Trượt.</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderInterview = () => (
    <div className="max-w-4xl mx-auto h-[calc(100vh-80px)] md:h-[600px] flex flex-col bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
      {/* Header */}
      <div className="bg-blue-600 p-4 text-white flex justify-between items-center shadow-md z-10">
        <div>
          <h2 className="font-bold text-lg flex items-center gap-2">
            <MessageSquare size={20} /> Coach Phỏng Vấn AI (15 Câu)
          </h2>
          <p className="text-blue-100 text-xs">
            Chế độ: Hỏi - Đáp - Sửa lỗi chi tiết
          </p>
        </div>
        {!interviewStarted && (
          <Button
            variant="secondary"
            onClick={startInterview}
            className="text-xs py-1 px-3 shadow-none border-none"
          >
            Bắt đầu Coach
          </Button>
        )}
        {interviewStarted && (
          <div className="text-xs bg-blue-700 px-3 py-1 rounded-full flex items-center gap-1">
            <Clock size={12} /> Câu {currentQuestionIndex + 1}/15
          </div>
        )}
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-6">
        {!interviewStarted ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-500 text-center p-8">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6 text-blue-600 animate-bounce-slow">
              <Award size={40} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              Luyện tập 3 chặng
            </h3>
            <p className="max-w-md mb-8 text-gray-600">
              1. Khởi động (5 câu)
              <br />
              2. Ứng xử tình huống (5 câu)
              <br />
              3. Quyền lợi & Cầu thị (5 câu)
            </p>
            <Button onClick={startInterview} className="px-8 py-3 text-lg">
              Bắt đầu ngay
            </Button>
          </div>
        ) : (
          <>
            {messages.map((msg, idx) => renderMessage(msg, idx))}
            {isTyping && (
              <div className="flex items-center gap-2 text-gray-400 text-xs ml-4 animate-pulse">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animation-delay-200"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animation-delay-400"></div>
                AI đang phân tích câu trả lời...
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Area */}
      {interviewStarted && (
        <div className="p-4 bg-white border-t border-gray-200">
          {/* Hint Area */}
          <div className="mb-3 flex justify-between items-center">
            {!showHint ? (
              <button
                onClick={() => setShowHint(true)}
                className="text-xs text-amber-600 font-bold flex items-center gap-1 hover:bg-amber-50 px-2 py-1 rounded transition-colors"
              >
                <Lightbulb size={14} /> Xem gợi ý trả lời (Bí kíp)
              </button>
            ) : (
              <div className="bg-amber-50 text-amber-800 p-3 rounded-lg text-sm w-full border border-amber-200 animate-fade-in relative">
                <button
                  onClick={() => setShowHint(false)}
                  className="absolute top-2 right-2 text-amber-500 hover:text-amber-700"
                >
                  <X size={14} />
                </button>
                <strong className="block mb-1 flex items-center gap-1">
                  <Unlock size={14} /> Gợi ý chiến thuật:
                </strong>
                {INTERVIEW_DATA[currentQuestionIndex]?.hint}
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <textarea
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              disabled={isTyping}
              placeholder="Nhập câu trả lời của bạn ở đây..."
              className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:bg-gray-100 text-sm resize-none h-[60px]"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!currentInput.trim() || isTyping}
              className="px-6 h-[60px]"
            >
              <Send size={20} />
            </Button>
          </div>
          <p className="text-[10px] text-gray-400 mt-2 text-center">
            Mẹo: Nhấn Enter để gửi. Trả lời càng chi tiết, AI phân tích càng
            chuẩn.
          </p>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col md:flex-row text-gray-800">
      {renderSidebar()}

      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <header className="mb-8 flex justify-between items-center md:hidden">
          <div className="font-bold text-xl text-blue-600">CV Coach Pro</div>
        </header>

        {activeTab === "input" && renderInputSection()}
        {activeTab === "analyze" && renderAnalysis()}
        {activeTab === "match" && renderJobFit()}
        {activeTab === "interview" && renderInterview()}
        {activeTab === "tips" && renderTips()}
      </main>
    </div>
  );
}
