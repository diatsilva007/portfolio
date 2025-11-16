import { useState, useEffect, useRef } from "react";

const useTypewriter = (
  texts,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseTime = 1000
) => {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (!texts || texts.length === 0) return;

    const currentText = texts[textIndex];

    const type = () => {
      if (!isDeleting) {
        // Digitando
        if (charIndex < currentText.length) {
          setDisplayText(currentText.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
          timeoutRef.current = setTimeout(type, typingSpeed);
        } else {
          // Terminou de digitar, pausa antes de deletar
          timeoutRef.current = setTimeout(() => {
            setIsDeleting(true);
          }, pauseTime);
        }
      } else {
        // Deletando
        if (charIndex > 0) {
          setDisplayText(currentText.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
          timeoutRef.current = setTimeout(type, deletingSpeed);
        } else {
          // Terminou de deletar, muda para próximo texto
          setIsDeleting(false);
          setTextIndex((textIndex + 1) % texts.length);
          timeoutRef.current = setTimeout(type, 500);
        }
      }
    };

    timeoutRef.current = setTimeout(
      type,
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [
    texts,
    textIndex,
    charIndex,
    isDeleting,
    typingSpeed,
    deletingSpeed,
    pauseTime,
  ]);

  return displayText;
};

export default useTypewriter;
