/**
 * Payskool domain icons: one Lucide icon per business concept.
 *
 * Import the concept (IconCollection, IconOverdue...), never the Lucide name, so a concept
 * keeps the same icon in every app. To change a concept's icon, change it here only.
 * Generic UI icons (chevrons, close, search, menu) are imported from lucide-react directly.
 */
export {
  // Money in and payment channels
  HandCoins as IconCollection, // Encaissements: money coming in, not an exchange
  Banknote as IconCashDesk, // Guichet caisse (cash and cheque at the school)
  Smartphone as IconMobileMoney, // Paiements en ligne, Mobile Money
  Plug as IconIntegrations, // Intégrations paiement (aggregator connections)
  ReceiptText as IconReceipt, // Reçus

  // Fees and schedule
  Tags as IconFeeStructure, // Grilles tarifaires
  CalendarClock as IconDueDate, // Échéances and tranches
  BadgePercent as IconDiscount, // Bourses et réductions

  // Payment status
  CircleCheck as IconPaid, // Payé
  Hourglass as IconOverdue, // Impayé, en retard (a delay, not a system error)

  // Recovery
  MessageSquareText as IconReminder, // Relances SMS, the product's core feature
  ChartPie as IconCollectionRate, // Taux de recouvrement

  // People and places
  School as IconSchool, // Établissement
} from 'lucide-react'
