import type { SVGProps } from "react";

/** UTR wordmark, traced from the brand logo. Inherits colour from `currentColor`. */
export function Logo({ title = "Under the Radar", ...props }: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg viewBox="190 540 1040 336" fill="currentColor" role="img" aria-label={title} {...props}>
      <path d="M195 560H300V735C300 783 318 800 365 800C412 800 430 783 430 735V657H535V740C535 830 478 872 365 872C252 872 195 830 195 740Z" />
      <path d="M430 560H768V632H714V870H609V632H430Z" />
      <path
        fillRule="evenodd"
        d="M790 560H1030C1102 560 1147 602 1147 660C1147 708 1122 741 1085 757L1157 872H1043L978 770H895V872H790ZM895 633H998C1024 633 1037 646 1037 666C1037 686 1024 698 998 698H895Z"
      />
      <path d="M1165 548H1190V555H1181V578H1174V555H1165ZM1194 548H1203L1209 566L1215 548H1224V578H1218V558L1211 578H1207L1200 558V578H1194Z" />
    </svg>
  );
}
