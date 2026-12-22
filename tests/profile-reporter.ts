import type {Reporter, TestResult} from "@playwright/test/reporter";

// Only aggregate outcomes may be retained from signed-in profile exercises.
export default class ProfileReporter implements Reporter {
  private passed = 0;
  private failed = 0;
  onTestEnd(_:unknown, result:TestResult) {
    if (result.status === "passed") this.passed++;
    else this.failed++;
  }
  async onEnd() {
    console.log("Profile checks passed %d, incomplete or failed %d",this.passed,this.failed);
    if (!this.passed || this.failed) return {status:"failed" as const};
  }
}
