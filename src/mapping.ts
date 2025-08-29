import { InstructorCreated as InstructorCreatedEvent } from "../generated/InfoContract/InfoContract"
import { Instructor } from "../generated/schema"

export function handleInstructorCreated(event: InstructorCreatedEvent): void {
  let id = event.transaction.hash.toHexString() + "-" + event.logIndex.toString()
  let entity = new Instructor(id)
  
  entity.instructorId = event.params.id
  entity.name = event.params.name
  entity.age = event.params.age
  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}