
function ContactForm() {
  return (
    <section id="contact" className="container mx-auto py-16">
      <div className='bg-gray-400 max-w-lg mx-auto rounded p-1'>
        <h3 className="text-3xl font-semibold text-center mb-8">Contact Me</h3>
        <form className="space-y-4">
          <input type="text" placeholder="Your Name" className="w-full p-3 border rounded" />
          <input type="email" placeholder="Your Email" className="w-full p-3 border rounded" />
          <textarea placeholder="Your Message" rows="4" className="w-full p-3 border rounded"></textarea>
          <button className="w-full py-3 bg-red-600 text-white rounded-lg hover:bg-red-700">Send</button>
        </form>
      </div>
    </section>
  );
}

export default ContactForm;