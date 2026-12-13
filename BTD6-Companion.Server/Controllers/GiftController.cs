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

        // GET
        [HttpGet]
        public ActionResult GetAll()
        {
            return Ok(_service.GetAll());
        }

        // GET: api/gift/{code}
        [HttpGet("{code:int}")]
        public ActionResult GetByCode(string code)
        {
            var gift = _service.GetByCode(code);

            if (gift == null)
                return NotFound();

            return Ok(gift);
        }
    }
}
