import { BookOpen, Github, Linkedin, Mail } from "lucide-react";

export const CONTACT_CONTENT = {
  ko: {
    label: "Contact",
    titlePrefix: "함께",
    titleHighlight: "이야기해볼까요",
    description: "새로운 기회를 찾고 있습니다.",
    subDescription:
      "궁금한 점이나 하고 싶은 이야기가 있다면 편하게 연락 주세요.",
    contacts: [
      {
        url: "https://github.com/zziny-me",
        title: "github.com/zziny-me",
        description: "프로젝트 코드 보기",
        icon: <Github className="w-6 h-6" />,
      },
      {
        url: "https://www.linkedin.com/in/%ED%98%9C%EC%A7%84-%EC%9E%A5-10893b237/",
        title: "LinkedIn Profile",
        description: "링크드인 프로필 보기",
        icon: <Linkedin className="w-6 h-6" />,
      },
      {
        url: "https://zinny-22.tistory.com/",
        title: "zinny-22.tistory.com",
        description: "개발 블로그 방문하기",
        icon: <BookOpen className="w-6 h-6" />,
      },
      {
        url: "mailto:hziny722@naver.com",
        title: "hziny722@naver.com",
        description: "이메일로 문의하기",
        icon: <Mail className="w-6 h-6" />,
      },
    ],
  },
  en: {
    label: "Contact",
    titlePrefix: "Let's Chat",
    titleHighlight: "Together",
    description: "I'm currently looking for new opportunities.",
    subDescription:
      "Whether you have a question, a project idea, or just want to say hi, feel free to reach out — I'll get back to you as soon as I can!",
    contacts: [
      {
        url: "https://github.com/zziny-me",
        title: "github.com/zziny-me",
        description: "View project code",
        icon: <Github className="w-6 h-6" />,
      },
      {
        url: "https://www.linkedin.com/in/%ED%98%9C%EC%A7%84-%EC%9E%A5-10893b237/",
        title: "LinkedIn Profile",
        description: "View LinkedIn profile",
        icon: <Linkedin className="w-6 h-6" />,
      },
      {
        url: "https://zinny-22.tistory.com",
        title: "zinny-22.tistory.com",
        description: "Visit development blog",
        icon: <BookOpen className="w-6 h-6" />,
      },
      {
        url: "mailto:hziny722@naver.com",
        title: "hziny722@naver.com",
        description: "Contact by email",
        icon: <Mail className="w-6 h-6" />,
      },
    ],
  },
};
