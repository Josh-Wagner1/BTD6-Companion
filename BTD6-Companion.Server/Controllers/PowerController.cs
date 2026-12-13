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

        // GET: api/power
        [HttpGet]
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
