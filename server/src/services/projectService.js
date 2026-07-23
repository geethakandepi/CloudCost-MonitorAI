import { findAllProjects } from '../repositories/projectRepository.js'

export async function getProjects() {
  return findAllProjects()
}