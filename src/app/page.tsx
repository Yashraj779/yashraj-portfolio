import FadeIn from "@/components/animations/FadeIn";

export default function Home() {
  return (
    <section className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <FadeIn>
          <h1 className="text-6xl font-bold">
            Yashraj Jangir S.
          </h1>
        </FadeIn>
        
        <FadeIn delay={0.5}>
          <p className="mt-4 text-xl text-gray-400">
            Building secure and responsive web applications with a foundation in cybersecurity.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}