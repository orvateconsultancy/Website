export const insights = [
  {
    slug: 'preparing-for-erp-implementation',
    title: 'What to prepare before an ERP implementation',
    image: 'team',
    description: 'A practical checklist for businesses getting ready to implement ERPNext: people, processes, data and decisions.',
    sections: [
      ['Name the people who decide', 'Choose one owner who can settle disagreements, and one person from each department who knows how the work is really done. A project without a decision maker waits at every fork.'],
      ['Write down how work moves today', 'Follow an order from enquiry to payment and a purchase from request to supplier payment. Note where paper is signed, where figures are retyped and where people wait. This is the raw material for the design.'],
      ['Clean the lists', 'Customers, suppliers and items are worth tidying before anything is imported. Remove duplicates, agree units of measure and decide on one naming style.'],
      ['Pick the cut-over date with care', 'A month-end or financial year-end makes opening balances easier to prove. Avoid your busiest season.'],
      ['Keep the first phase small', 'Start with what hurts most, usually sales, stock and accounts. A first phase that goes live builds the confidence that the next one needs.'],
    ],
  },
  {
    slug: 'moving-from-legacy-software-to-erpnext',
    title: 'Moving from older accounting software to ERPNext',
    image: 'papers',
    description: 'How to move from spreadsheets, desktop accounting packages or an older ERP to ERPNext without losing your history.',
    sections: [
      ['Signs it is time', 'Reports need exporting and rebuilding, only one computer can open the books, or stock and accounts live in separate tools that never quite agree.'],
      ['Decide what history to bring', 'Opening balances, unpaid invoices, unpaid bills and stock on hand are essential. Years of old transactions are often better kept readable in the old system.'],
      ['Rehearse the import', 'Load a copy first. Compare the trial balance, debtors, creditors and stock valuation with the old figures, and resolve every difference before going further.'],
      ['Agree the switch', 'Set a date after which nothing is entered in the old system. Running both for long doubles the work and splits the truth.'],
    ],
  },
  {
    slug: 'month-end-close-checklist',
    title: 'A month-end close checklist for growing businesses',
    image: 'notes',
    description: 'The steps that make month-end faster and more reliable, from reconciliations to locking the period.',
    sections: [
      ['Reconcile money first', 'Match every bank account, mobile money statement and petty cash float. Unexplained items get a name against them.'],
      ['Check what is owed', 'Review aged debtors and creditors. Chase what is overdue and query what looks wrong.'],
      ['Count and value stock', 'Count the items that matter most and investigate differences instead of simply adjusting them away.'],
      ['Record what has not been billed', 'Accrue for costs incurred but not yet invoiced, and post depreciation.'],
      ['Review tax and payroll', 'Agree VAT, withholding and payroll figures to the ledger before returns are filed.'],
      ['Lock the period', 'Close the month in the system so that reported figures cannot quietly change.'],
    ],
  },
  {
    slug: 'questions-to-ask-about-etims-and-your-erp',
    title: 'Questions to ask about eTIMS and your ERP',
    image: 'desk',
    description: 'What to settle before connecting your ERP to KRA eTIMS: which documents, which branches, failures and reconciliation.',
    sections: [
      ['Which route will you use?', 'There is more than one way to connect to eTIMS. Confirm which applies to your business against current KRA guidance before anyone starts building.'],
      ['Which documents are covered?', 'List every way you bill: invoices, credit notes, counter sales, deposits and exports. Each needs a tested answer.'],
      ['What happens when the link is down?', 'Agree how invoices are queued, retried and reported so that nothing is lost or sent twice.'],
      ['Are item records ready?', 'Classification and tax details on each item need to be right before transmission works.'],
      ['Who checks it monthly?', 'Compare what your ERP shows with what was transmitted, and fix gaps while they are still fresh.'],
    ],
  },
];
