import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

const CYCLES_PER_LETTER = 2;
const SHUFFLE_TIME = 50;
const CHARS = "!@#$%^&*():{};|,.<>/?";

const EncryptButton = ({
  href,
  download,
  text = "Download CV",
  onClick,
  className = "",
  trailingIconClass,
}) => {
  const intervalRef = useRef(null);
  const [displayText, setDisplayText] = useState(text);

  // Atualiza quando o texto muda (ex: mudança de idioma)
  useEffect(() => {
    setDisplayText(text);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [text]);

  const scramble = () => {
    let pos = 0;

    intervalRef.current = setInterval(() => {
      const scrambled = text
        .split("")
        .map((char, index) => {
          if (pos / CYCLES_PER_LETTER > index) {
            return char;
          }

          const randomCharIndex = Math.floor(Math.random() * CHARS.length);
          const randomChar = CHARS[randomCharIndex];

          return randomChar;
        })
        .join("");

      setDisplayText(scrambled);
      pos++;

      if (pos >= text.length * CYCLES_PER_LETTER) {
        stopScramble();
      }
    }, SHUFFLE_TIME);
  };

  const stopScramble = () => {
    clearInterval(intervalRef.current || undefined);
    setDisplayText(text);
  };

  const rootClassName =
    `btn encrypt-btn group relative overflow-hidden ${className}`.trim();

  const content = (
    <>
      <div className="relative z-10 flex items-center gap-2">
        <i className="bx bx-download"></i>
        <span>{displayText}</span>
        {trailingIconClass ? <i className={trailingIconClass}></i> : null}
      </div>
      <motion.span
        initial={{
          y: "100%",
        }}
        animate={{
          y: "-100%",
        }}
        transition={{
          repeat: Infinity,
          repeatType: "mirror",
          duration: 1,
          ease: "linear",
        }}
        className="encrypt-gradient"
      />
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        whileHover={{
          scale: 1.025,
        }}
        whileTap={{
          scale: 0.975,
        }}
        onMouseEnter={scramble}
        onMouseLeave={stopScramble}
        className={rootClassName}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      whileHover={{
        scale: 1.025,
      }}
      whileTap={{
        scale: 0.975,
      }}
      onMouseEnter={scramble}
      onMouseLeave={stopScramble}
      onClick={onClick}
      className={rootClassName}
    >
      {content}
    </motion.button>
  );
};

export default EncryptButton;
