// ─── Initial chat messages ────────────────────────────────────────────────────
export const initialMessages = [
  {
    id: 1, sender: 'user',
    text: 'Please analyze the attached PDF document.',
    time: '2:30 pm',
    attachments: [
      { name: 'sales_contract.pdf',  type: 'pdf',  time: '2:30 pm' },
      { name: 'product_details.docx', type: 'docx', time: '1:25 am' },
    ],
  },
  {
    id: 2, sender: 'ai',
    text: "Sure! I've received the documents you attached.\nI'll analyze them now. This should only take a moment.",
    time: '2:30 pm',
  },
  {
    id: 3, sender: 'user',
    text: 'Tell me about the key terms in the contract.',
    time: '2:31 pm',
  },
  {
    id: 4, sender: 'ai', time: '2:31 pm',
    structured: {
      intro: 'Here\'s a summary of the key terms in the contract "sales_contract.pdf":',
      items: [
        { label: 'Parties:',         text: 'The agreement is between Alpha Tech (the Supplier) and Beta Market (the Purchaser).' },
        { label: 'Payment Terms:',   text: 'The Purchaser agrees to pay 60% within 30 days from the invoice date.' },
        { label: 'Delivery:',        text: 'The Supplier will deliver the specified product by September 30, 2026, to the Purchaser\'s main warehouse.' },
        { label: 'Confidentiality:', text: 'Both parties must keep all information and terms of the agreement confidential.' },
      ],
    },
  },
];

// ─── Chat history sidebar ─────────────────────────────────────────────────────
export const chatHistory = [
  {
    section: 'Today',
    chats: [
      { id: 1, title: 'Debugging React Error', time: '10:45 am', preview: 'Knurrancce Ipsum 20, 00...' },
      { id: 2, title: 'Insurance Question',    time: '10:20 am', preview: 'Kultern, Ipsum Augue...'   },
      { id: 3, title: 'Kubernetes Help',        time: '9:15 am',  preview: 'Itsuren, Ipsum Augue...'  },
    ],
  },
  {
    section: 'Yesterday',
    chats: [
      { id: 4, title: 'AI Agent Architecture', time: '6:45 pm', preview: 'Kuiren, Ipsum Augie...'  },
      { id: 5, title: 'Angular Filter Logic',  time: '4:30 pm', preview: 'Keiren, Ipsum Augue...' },
    ],
  },
];

// ─── Documents panels ─────────────────────────────────────────────────────────
export const docs1 = [
  { name: 'sales_contract.pdf',  size: '452 KB', type: 'pdf'  },
  { name: 'product_details.docx', size: '1.2 MB', type: 'docx' },
  { name: 'Requirements.pdf',    size: '798 KB', type: 'pdf'  },
  { name: 'NDA_AlphaTech.pdf',   size: '1.04 KB', type: 'pdf' },
  { name: 'invoice_example.pdf', size: '562 KB', type: 'pdf'  },
];

export const docs2 = [
  { name: 'sales_contract.pdf',  size: '453 KB', type: 'pdf'  },
  { name: 'product_details.docx', size: '1.0 MB', type: 'docx' },
  { name: 'requiments.paff',     size: '288 KB', type: 'pdf'  },
];

// ─── Customers ────────────────────────────────────────────────────────────────
export const customers = [
  { id: 'alpha-tech',   label: 'Alpha Tech',   avatar: 'AT', color: '#3b5bdb' },
  { id: 'beta-market',  label: 'Beta Market',  avatar: 'BM', color: '#2f9e44' },
  { id: 'gamma-corp',   label: 'Gamma Corp',   avatar: 'GC', color: '#e67700' },
  { id: 'delta-inc',    label: 'Delta Inc',    avatar: 'DI', color: '#9c36b5' },
  { id: 'epsilon-llc',  label: 'Epsilon LLC',  avatar: 'EL', color: '#e03131' },
];

// ─── AI Models ────────────────────────────────────────────────────────────────
export const models = [
  { id: 'claude-opus-4',   label: 'Claude Opus 4',   badge: 'Most capable' },
  { id: 'claude-sonnet-4', label: 'Claude Sonnet 4', badge: 'Recommended'  },
  { id: 'claude-haiku-4',  label: 'Claude Haiku 4',  badge: 'Fastest'      },
];

// ─── Nav items ────────────────────────────────────────────────────────────────
export const navItemIds = ['docs', 'chat', 'tasks', 'history', 'users', 'profile', 'power'];
