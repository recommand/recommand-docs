/** "1 question" or "N questions". Shared by server and client components. */
export function questionCount(count: number): string {
  return count === 1 ? "1 question" : `${count} questions`;
}
