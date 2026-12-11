using BTD6_Companion.Server.Services;
using Microsoft.AspNetCore.Mvc;

namespace BTD6_Companion.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PowerController : ControllerBase
    {
        private readonly PowerService _service;

        public PowerController(PowerService service)
        {
            _service = service;
        }

        // GET: api/power/default
        [HttpGet("default")]
        public ActionResult GetDefault()
        {
            return Ok(_service.GetDefault());
        }

        // GET: api/power/default1
        [HttpGet("default1")]
        public ActionResult GetDefault1()
        {
            return Ok(_service.GetDefault1());
        }

        // GET: api/power/all
        [HttpGet("all")]
        public ActionResult GetAll()
        {
            return Ok(_service.GetAll());
        }

        // GET: api/power/{name}
        [HttpGet("{name}")]
        public ActionResult GetByName(string name)
        {
            var power = _service.GetByName(name);

            if (power == null)
                return NotFound();

            return Ok(power);
        }
    }
}
