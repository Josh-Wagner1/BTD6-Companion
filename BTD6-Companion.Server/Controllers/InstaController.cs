using BTD6_Companion.Server.Services;
using Microsoft.AspNetCore.Mvc;

namespace BTD6_Companion.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class InstaController : ControllerBase
    {
        private readonly InstaService _service;

        public InstaController(InstaService service)
        {
            _service = service;
        }

        // GET: api/insta/default
        [HttpGet("default")]
        public ActionResult GetDefault()
        {
            return Ok(_service.GetDefault());
        }

        // GET: api/insta/default1
        [HttpGet("default1")]
        public ActionResult GetDefault1()
        {
            return Ok(_service.GetDefault1());
        }

        // GET: api/insta/default3
        [HttpGet("default3")]
        public ActionResult GetDefault3()
        {
            return Ok(_service.GetDefault3());
        }

        // GET: api/insta/all
        [HttpGet("all")]
        public ActionResult GetDefaultAll()
        {
            return Ok(_service.GetAll());
        }

        // GET: api/insta/{name}/{pathCode}
        [HttpGet("{name}/{pathCode}")]
        public ActionResult GetByNameAndCode(string name, string pathCode)
        {
            var insta = _service.GetByNameAndCode(name, pathCode);

            if (insta == null)
                return NotFound();

            return Ok(insta);
        }
    }
}