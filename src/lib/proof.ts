/** Approved quotes only. The band stays off the page until at least three exist. */
export type ProofItem = {
  quote: string
  name: string
  detail?: string
  approved: boolean
}

export const proofItems: readonly ProofItem[] = []
