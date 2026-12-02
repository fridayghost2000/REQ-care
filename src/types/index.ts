export type AppTab = 'home' | 'equipment' | 'requests' | 'profile'

export type ScreenRoute =
  | { name: 'home' }
  | { name: 'equipment'; initialCategory?: EquipmentCategory; initialQuery?: string }
  | { name: 'equipment-detail'; equipmentId: string }
  | { name: 'services' }
  | { name: 'service-detail'; serviceId: string }
  | {
      name: 'request-flow'
      presetType?: RequestType
      presetItemName?: string
    }
  | { name: 'requests' }
  | { name: 'request-detail'; requestId: string }
  | { name: 'profile' }
  | { name: 'support' }

export type EquipmentCategory =
  | 'All Equipment'
  | 'Wheelchairs'
  | 'Mobility'
  | 'Bedroom'
  | 'Patient Lifts'
  | 'Seating'
  | 'Daily Living Aids'

export interface EquipmentItem {
  id: string
  name: string
  category: Exclude<EquipmentCategory, 'All Equipment'>
  shortDescription: string
  features: string[]
  image?: string
  gallery?: string[]
  isRentable: boolean
  rentalRateNote?: string
  isPopular?: boolean
}

export interface ServiceItem {
  id: string
  title: string
  shortDescription: string
  fullDescription: string
  highlights: string[]
  image: string
  requestType: RequestType
}

export type RequestType =
  | 'Equipment'
  | 'Equipment Rental'
  | 'Repair / Maintenance'
  | 'Home Modification'
  | 'Medical Supply Resupply'
  | 'Complex Rehabilitation'

export type RequestStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Information Required'
  | 'Assessment Scheduled'
  | 'Scheduled'
  | 'Completed'

export interface RequestTimelineStep {
  status: RequestStatus
  label: string
  description: string
  timestamp?: string
  completed: boolean
  current?: boolean
}

export interface CustomerRequest {
  id: string
  referenceNumber: string
  type: RequestType
  itemName: string
  description: string
  additionalNotes?: string
  submittedDate: string
  status: RequestStatus
  contactName: string
  contactEmail: string
  contactPhone: string
  cityState: string
  preferredContactMethod?: string
  preferredTime?: string
  timeline: RequestTimelineStep[]
}

export interface BranchLocation {
  id: string
  city: string
  state: string
  address: string
  phone: string
  isHeadquarters?: boolean
  directionsUrl: string
}

export interface NotificationItem {
  id: string
  title: string
  message: string
  time: string
  unread: boolean
  requestId?: string
}
