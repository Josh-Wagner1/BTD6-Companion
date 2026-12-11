using BTD6_Companion.Server.Services;
using Microsoft.AspNetCore.Mvc;

namespace BTD6_Companion.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class GiftController : ControllerBase
    {
        private readonly GiftService _service;

        public GiftController(GiftService service)
        {
            _service = service;
        }

        // GET: api/gift/default
        [HttpGet("default")]
        public ActionResult GetDefault()
        {
            return Ok(_service.GetDefault());
        }

        // GET: api/gift/default1
        [HttpGet("default1")]
        public ActionResult GetDefault1()
        {
            return Ok(_service.GetDefault1());
        }

        // GET: api/gift/all
        [HttpGet("all")]
        public ActionResult GetAll()
        {
            return Ok(_service.GetAll());
        }

        // GET: api/gift/{code}
        [HttpGet("{code}")]
        public ActionResult GetByCode(string code)
        {
            var gift = _service.GetByCode(code);

            if (gift == null)
                return NotFound();

            return Ok(gift);
        }
    }
}
