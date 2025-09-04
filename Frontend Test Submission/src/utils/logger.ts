export type LogStack = "frontend" | "backend";
export type LogLevel = "info" | "error" | "debug";
export type LogPackage = "component" | "handler" | "route";

export async function Log(stack: LogStack, level: LogLevel, pkg: LogPackage, message: string): Promise<void> {
  try {
    await fetch("http://20.244.56.144/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message,
      }),
    });
  } catch (error) {
    // Intentionally swallow to avoid breaking UX
  }
}


