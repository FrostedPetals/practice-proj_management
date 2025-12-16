export const UserRolesEnum={
  ADMIN:"admin",
  PROJECT_ADMIN:"project_admin",
  MEMBER:"member"
}

export const AvailableUserRole=Object.values(UserRolesEnum)

export const TaskStatusEnum={
  DONE:"done",
  TODO:"todo",
  IN_PROGRESS:"in_progress"
}

export const AvailableTaskStatus=Object.values(TaskStatusEnum)