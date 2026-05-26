import { randomBytes, timingSafeEqual } from "node:crypto";
import { loadExecApprovals } from "../infra/exec-approvals.js";

let fallbackApprovalRuntimeToken: string | null = null;

function readSharedApprovalRuntimeToken(): string | null {
  const token = loadExecApprovals().socket?.token?.trim();
  return token ? token : null;
}

export function getOperatorApprovalRuntimeToken(): string {
  const sharedToken = readSharedApprovalRuntimeToken();
  if (sharedToken) {
    return sharedToken;
  }
  fallbackApprovalRuntimeToken ??= randomBytes(32).toString("base64url");
  return fallbackApprovalRuntimeToken;
}

export function isOperatorApprovalRuntimeToken(value: string | null | undefined): boolean {
  const token = value?.trim();
  if (!token) {
    return false;
  }
  const expected = getOperatorApprovalRuntimeToken();
  const tokenBytes = Buffer.from(token);
  const expectedBytes = Buffer.from(expected);
  return tokenBytes.length === expectedBytes.length && timingSafeEqual(tokenBytes, expectedBytes);
}
