interface SetIntervalOnVisibleOptions {
  element: Element | null;
  callback: () => void;
  interval: number;
}

interface SetTimeoutOnVisibleOptions {
  element: Element | null;
  callback: () => void;
  timeout: number;
}

export function setIntervalOnVisible({
  element,
  callback,
  interval,
}: SetIntervalOnVisibleOptions): (() => void) | undefined {
  if (!element) return;

  let intervalId: NodeJS.Timeout | null = null;

  const observer = new IntersectionObserver(
    (entries) => {
      const isVisible = entries[0].isIntersecting;
      if (isVisible && !intervalId) {
        intervalId = setInterval(callback, interval);
      } else if (!isVisible && intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    },
    { threshold: 0.1 }
  );

  observer.observe(element);

  return () => {
    if (intervalId) clearInterval(intervalId);
    observer.disconnect();
  };
}

export function setTimeoutOnVisible({
  element,
  callback,
  timeout,
}: SetTimeoutOnVisibleOptions): (() => void) | undefined {
  if (!element) return;

  let timeoutId: NodeJS.Timeout | null = null;

  const observer = new IntersectionObserver(
    (entries) => {
      const isVisible = entries[0].isIntersecting;
      if (isVisible && !timeoutId) {
        timeoutId = setTimeout(callback, timeout);
      } else if (!isVisible && timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    },
    { threshold: 0.1 }
  );

  observer.observe(element);

  return () => {
    if (timeoutId) clearTimeout(timeoutId);
    observer.disconnect();
  };
}

export default setTimeoutOnVisible;