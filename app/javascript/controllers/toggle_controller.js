import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="toggle"
export default class extends Controller {
  static targets = [ 'content', 'hideable', 'show' ]

  connect() {
    console.log('hello from toggle controller')
    console.log(this.element);
    console.log(this.hideableTarget);
    console.log(this.showTarget);
    console.log(this.contentTarget)
  }

  call(event) {
    event.preventDefault()
    if (this.hideableTarget.classList.contains('d-none')) {
      this.hideableTarget.classList.remove('d-none')
      this.showTarget.classList.add('d-none')
      this.contentTarget.classList.remove('col-md-12')
      this.contentTarget.classList.add('col-md-10')
    } else {
      this.hideableTarget.classList.add('d-none')
      this.showTarget.classList.remove('d-none')
      this.contentTarget.classList.remove('col-md-10')
      this.contentTarget.classList.add('col-md-12')
    }
  }
}
