function UserProfile(name, role) {
  this.name = name
  this.role = role
  this.active = true

  this.showInfo = function () {
    const status = this.active ? "activo" : "inactivo"
    console.log(`${this.name} | Rol: ${this.role} | Estado: ${status}`)
  }

  this.deactivate = function () {
    this.active = false;
  }

  this.hasRole = function (roleToCheck) {
    return this.role === roleToCheck;
  }
}

const adminProfile = new UserProfile("Ana", "admin")
const editorProfile = new UserProfile("Luis", "editor")
const readerProfile = new UserProfile("Eva", "lector")

editorProfile.deactivate()

const profiles = [adminProfile, editorProfile, readerProfile];
for (const profile of profiles) {
  profile.showInfo()
}

console.log(`¿Ana es admin? ${adminProfile.hasRole("admin")}`)
console.log(`¿Eva es admin? ${readerProfile.hasRole("admin")}`)
