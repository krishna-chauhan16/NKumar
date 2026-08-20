'use client'

import { useState, useEffect } from 'react'
import { Branch, getBranches, getActiveBranch, setActiveBranch, getBranchDetails } from '@/lib/pos-store'
import { getActiveUser, isMasterAdmin, getUserBranch } from '@/lib/auth-store'
import { Building2, Check, ChevronDown, Lock, Plus, Settings, Store } from 'lucide-react'
import { ManageBranchesModal } from './manage-branches-modal'

export function BranchSwitcher({
  showAllOption = true,
  className = '',
}: {
  showAllOption?: boolean
  className?: string
}) {
  const [branches, setBranches] = useState<Branch[]>([])
  const [activeBranchId, setBranchState] = useState<string>('B1')
  const [open, setOpen] = useState(false)
  const [manageModalOpen, setManageModalOpen] = useState(false)
  const [userAssignedBranch, setUserAssignedBranch] = useState<string | null>(null)
  const [isSuper, setIsSuper] = useState<boolean>(true)

  const reload = () => {
    setBranches(getBranches())
    const user = getActiveUser()
    const assigned = getUserBranch(user)
    setUserAssignedBranch(assigned)
    const superAdmin = isMasterAdmin(user)
    setIsSuper(superAdmin)

    if (assigned) {
      // Locked to their own branch
      setActiveBranch(assigned)
      setBranchState(assigned)
    } else {
      setBranchState(getActiveBranch())
    }
  }

  useEffect(() => {
    reload()
    window.addEventListener('nkumar_branch_changed', reload)
    window.addEventListener('nkumar_branches_updated', reload)
    window.addEventListener('auth_state_changed', reload)
    return () => {
      window.removeEventListener('nkumar_branch_changed', reload)
      window.removeEventListener('nkumar_branches_updated', reload)
      window.removeEventListener('auth_state_changed', reload)
    }
  }, [])

  const handleSelect = (branchId: string) => {
    if (!isSuper) return // Non-admin cannot switch branches
    setActiveBranch(branchId)
    setBranchState(branchId)
    setOpen(false)
  }

  const activeBranchObj = getBranchDetails(activeBranchId)
  const currentLabel =
    activeBranchId === 'ALL'
      ? 'All Branches (Consolidated)'
      : `${activeBranchObj.code}: ${activeBranchObj.name}`

  // ── FOR BRANCH STAFF: SHOW STATIC LOCKED BADGE (NO DROPDOWN) ──
  if (!isSuper && userAssignedBranch) {
    return (
      <div className={`inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary shadow-2xs ${className}`}>
        <Store className="size-3.5 text-primary shrink-0" />
        <span className="truncate max-w-[200px]">{activeBranchObj.name}</span>
        <Lock className="size-3 text-muted-foreground ml-1" title="Restricted to your assigned store" />
      </div>
    )
  }

  // ── FOR MASTER ADMIN: FULL MULTI-BRANCH SELECTOR ──
  return (
    <>
      <div className={`relative inline-block text-left ${className}`}>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="
            inline-flex items-center gap-2 rounded-full border border-primary/20
            bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary
            shadow-2xs transition-all hover:bg-primary/10 hover:border-primary/40
            focus:outline-none cursor-pointer
          "
        >
          <Store className="size-3.5 text-primary shrink-0" />
          <span className="truncate max-w-[180px] sm:max-w-[220px]">{currentLabel}</span>
          <ChevronDown className="size-3 text-primary/70 transition-transform duration-200 shrink-0" />
        </button>

        {open && (
          <>
            {/* Backdrop to close on outside click */}
            <div
              className="fixed inset-0 z-40 bg-transparent"
              onClick={() => setOpen(false)}
            />

            <div
              className="
                absolute left-0 sm:right-0 sm:left-auto mt-2 z-50 w-72 origin-top-left sm:origin-top-right
                rounded-2xl border-2 border-border bg-card p-2 shadow-xl outline-none
                animate-in fade-in zoom-in-95 duration-100 font-sans
              "
            >
              <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-border/60 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Admin Branch Selector
                </span>
                <span className="text-[9px] font-bold bg-primary/10 text-primary px-1.5 py-0.2 rounded">
                  Super Admin
                </span>
              </div>

              <div className="space-y-1 max-h-[220px] overflow-y-auto pr-1">
                {branches.map((b) => {
                  const isSelected = activeBranchId === b.id
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => handleSelect(b.id)}
                      className={`
                        w-full flex items-start gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition-colors cursor-pointer
                        ${isSelected ? 'bg-primary/10 text-primary font-bold' : 'text-foreground hover:bg-muted'}
                      `}
                    >
                      <Building2 className={`size-4 mt-0.5 shrink-0 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="truncate font-semibold">{b.name}</span>
                          {isSelected && <Check className="size-3.5 text-primary shrink-0 ml-1" />}
                        </div>
                        <p className="text-[10px] text-muted-foreground truncate">{b.address}</p>
                      </div>
                    </button>
                  )
                })}

                {showAllOption && (
                  <>
                    <div className="my-1 border-t border-border/60" />
                    <button
                      type="button"
                      onClick={() => handleSelect('ALL')}
                      className={`
                        w-full flex items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition-colors cursor-pointer
                        ${activeBranchId === 'ALL' ? 'bg-primary/10 text-primary font-bold' : 'text-foreground hover:bg-muted'}
                      `}
                    >
                      <div className="flex items-center gap-2">
                        <Store className="size-4 text-muted-foreground" />
                        <div>
                          <div className="font-semibold">Consolidated / All Stores</div>
                          <p className="text-[10px] text-muted-foreground">Aggregate sales & stock</p>
                        </div>
                      </div>
                      {activeBranchId === 'ALL' && <Check className="size-3.5 text-primary shrink-0" />}
                    </button>
                  </>
                )}
              </div>

              {/* Manage / Add Branch Button */}
              <div className="mt-1 pt-1.5 border-t border-border/80">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    setManageModalOpen(true)
                  }}
                  className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-secondary/80 py-2 text-xs font-bold text-foreground hover:bg-secondary transition-colors cursor-pointer"
                >
                  <Settings className="size-3.5 text-primary" />
                  <span>Manage / Add Branches</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {manageModalOpen && (
        <ManageBranchesModal
          open={manageModalOpen}
          onClose={() => setManageModalOpen(false)}
        />
      )}
    </>
  )
}
