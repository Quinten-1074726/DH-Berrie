import './style.css';
import systeemprompt from '../data/systeemprompt.txt?raw';
import kennisbank from '../data/kennisbank.json';

// ===== Inhoud: persona, kennis en begroeting =====
const NAME="Berrie";
const GREETING="Hoi! Ik ben Berrie, de digitale stem van ’t Zoet. Als AI neem ik je graag mee in mijn verleden, heden en toekomst. Ik ben ook benieuwd naar hoe jij mijn omgeving ziet. Waar ben je nieuwsgierig naar?";
// ===== Bestanden: aardbei met skelet (idle) en losse animaties =====
const ASSETS={idle:"/models/berrie_idle.fbx",wave:"/animations/wave.fbx",talk:"/animations/talk.fbx",talk2:"/animations/talk2.fbx",think:"/animations/think.fbx",point:"/animations/point.fbx",shrug:"/animations/shrug.fbx",happy:"/animations/happy.fbx",glb:"/models/aardbei.glb"};
const FACE={"mouth": {"cx": 0, "cy": 1.075, "hw": 0.17, "hh": 0.1, "nx": 16, "ny": 8, "pts": [[-0.17, 1.175, 0.4138], [-0.1488, 1.175, 0.4175], [-0.1275, 1.175, 0.4232], [-0.1063, 1.175, 0.43], [-0.085, 1.175, 0.4399], [-0.0638, 1.175, 0.4497], [-0.0425, 1.175, 0.4594], [-0.0212, 1.175, 0.466], [0.0, 1.175, 0.4718], [0.0212, 1.175, 0.4667], [0.0425, 1.175, 0.4607], [0.0638, 1.175, 0.4511], [0.085, 1.175, 0.44], [0.1062, 1.175, 0.4297], [0.1275, 1.175, 0.4234], [0.1488, 1.175, 0.4188], [0.17, 1.175, 0.4143], [-0.17, 1.15, 0.4248], [-0.1488, 1.15, 0.4275], [-0.1275, 1.15, 0.4325], [-0.1063, 1.15, 0.4358], [-0.085, 1.15, 0.448], [-0.0638, 1.15, 0.4589], [-0.0425, 1.15, 0.4682], [-0.0212, 1.15, 0.4758], [0.0, 1.15, 0.4811], [0.0212, 1.15, 0.4758], [0.0425, 1.15, 0.4695], [0.0638, 1.15, 0.4589], [0.085, 1.15, 0.4476], [0.1062, 1.15, 0.4363], [0.1275, 1.15, 0.4306], [0.1488, 1.15, 0.4276], [0.17, 1.15, 0.4246], [-0.17, 1.125, 0.4295], [-0.1488, 1.125, 0.4314], [-0.1275, 1.125, 0.4341], [-0.1063, 1.125, 0.4365], [-0.085, 1.125, 0.4373], [-0.0638, 1.125, 0.454], [-0.0425, 1.125, 0.4626], [-0.0212, 1.125, 0.469], [0.0, 1.125, 0.4728], [0.0212, 1.125, 0.4696], [0.0425, 1.125, 0.464], [0.0638, 1.125, 0.4546], [0.085, 1.125, 0.4394], [0.1062, 1.125, 0.4368], [0.1275, 1.125, 0.4338], [0.1488, 1.125, 0.431], [0.17, 1.125, 0.428], [-0.17, 1.1, 0.4299], [-0.1488, 1.1, 0.4325], [-0.1275, 1.1, 0.4354], [-0.1063, 1.1, 0.4378], [-0.085, 1.1, 0.4403], [-0.0638, 1.1, 0.4398], [-0.0425, 1.1, 0.4474], [-0.0212, 1.1, 0.4509], [0.0, 1.1, 0.4543], [0.0212, 1.1, 0.4515], [0.0425, 1.1, 0.4487], [0.0638, 1.1, 0.4398], [0.085, 1.1, 0.4413], [0.1062, 1.1, 0.4383], [0.1275, 1.1, 0.4349], [0.1488, 1.1, 0.4315], [0.17, 1.1, 0.4284], [-0.17, 1.075, 0.4265], [-0.1488, 1.075, 0.4296], [-0.1275, 1.075, 0.4337], [-0.1063, 1.075, 0.4375], [-0.085, 1.075, 0.4403], [-0.0638, 1.075, 0.4423], [-0.0425, 1.075, 0.4437], [-0.0212, 1.075, 0.444], [0.0, 1.075, 0.445], [0.0212, 1.075, 0.4449], [0.0425, 1.075, 0.4448], [0.0638, 1.075, 0.4433], [0.085, 1.075, 0.4404], [0.1062, 1.075, 0.437], [0.1275, 1.075, 0.4335], [0.1488, 1.075, 0.4295], [0.17, 1.075, 0.4264], [-0.17, 1.05, 0.4225], [-0.1488, 1.05, 0.4268], [-0.1275, 1.05, 0.4309], [-0.1063, 1.05, 0.435], [-0.085, 1.05, 0.439], [-0.0638, 1.05, 0.4422], [-0.0425, 1.05, 0.4431], [-0.0212, 1.05, 0.4439], [0.0, 1.05, 0.4443], [0.0212, 1.05, 0.4437], [0.0425, 1.05, 0.4431], [0.0638, 1.05, 0.4423], [0.085, 1.05, 0.4391], [0.1062, 1.05, 0.4355], [0.1275, 1.05, 0.4317], [0.1488, 1.05, 0.4275], [0.17, 1.05, 0.4239], [-0.17, 1.025, 0.42], [-0.1488, 1.025, 0.4261], [-0.1275, 1.025, 0.4275], [-0.1063, 1.025, 0.4319], [-0.085, 1.025, 0.4364], [-0.0638, 1.025, 0.4394], [-0.0425, 1.025, 0.4399], [-0.0212, 1.025, 0.4404], [0.0, 1.025, 0.441], [0.0212, 1.025, 0.441], [0.0425, 1.025, 0.4406], [0.0638, 1.025, 0.4399], [0.085, 1.025, 0.4365], [0.1062, 1.025, 0.4327], [0.1275, 1.025, 0.428], [0.1488, 1.025, 0.4232], [0.17, 1.025, 0.4191], [-0.17, 1.0, 0.4139], [-0.1488, 1.0, 0.4188], [-0.1275, 1.0, 0.4231], [-0.1063, 1.0, 0.4274], [-0.085, 1.0, 0.4319], [-0.0638, 1.0, 0.4353], [-0.0425, 1.0, 0.4358], [-0.0212, 1.0, 0.4363], [0.0, 1.0, 0.4369], [0.0212, 1.0, 0.4375], [0.0425, 1.0, 0.4368], [0.0638, 1.0, 0.4353], [0.085, 1.0, 0.432], [0.1062, 1.0, 0.4276], [0.1275, 1.0, 0.4231], [0.1488, 1.0, 0.4184], [0.17, 1.0, 0.4133], [-0.17, 0.975, 0.4072], [-0.1488, 0.975, 0.4122], [-0.1275, 0.975, 0.417], [-0.1063, 0.975, 0.4217], [-0.085, 0.975, 0.4267], [-0.0638, 0.975, 0.4311], [-0.0425, 0.975, 0.431], [-0.0212, 0.975, 0.431], [0.0, 0.975, 0.4353], [0.0212, 0.975, 0.4317], [0.0425, 0.975, 0.4313], [0.0638, 0.975, 0.4307], [0.085, 0.975, 0.4271], [0.1062, 0.975, 0.4221], [0.1275, 0.975, 0.4171], [0.1488, 0.975, 0.4122], [0.17, 0.975, 0.4066]]}, "eyeL": {"cx": -0.211, "cy": 1.289, "hw": 0.16, "hh": 0.14, "nx": 12, "ny": 12, "pts": [[-0.371, 1.429, 0.3495], [-0.3443, 1.429, 0.364], [-0.3177, 1.429, 0.3754], [-0.291, 1.429, 0.3785], [-0.2643, 1.429, 0.3884], [-0.2377, 1.429, 0.4017], [-0.211, 1.429, 0.4149], [-0.1843, 1.429, 0.4274], [-0.1577, 1.429, 0.4383], [-0.131, 1.429, 0.4486], [-0.1043, 1.429, 0.4559], [-0.0777, 1.429, 0.4624], [-0.051, 1.429, 0.4663], [-0.371, 1.4057, 0.3515], [-0.3443, 1.4057, 0.3647], [-0.3177, 1.4057, 0.3754], [-0.291, 1.4057, 0.3822], [-0.2643, 1.4057, 0.3925], [-0.2377, 1.4057, 0.4069], [-0.211, 1.4057, 0.4193], [-0.1843, 1.4057, 0.4294], [-0.1577, 1.4057, 0.4404], [-0.131, 1.4057, 0.4501], [-0.1043, 1.4057, 0.457], [-0.0777, 1.4057, 0.4642], [-0.051, 1.4057, 0.4695], [-0.371, 1.3823, 0.351], [-0.3443, 1.3823, 0.3644], [-0.3177, 1.3823, 0.3743], [-0.291, 1.3823, 0.3824], [-0.2643, 1.3823, 0.3969], [-0.2377, 1.3823, 0.4043], [-0.211, 1.3823, 0.4083], [-0.1843, 1.3823, 0.4225], [-0.1577, 1.3823, 0.4362], [-0.131, 1.3823, 0.4435], [-0.1043, 1.3823, 0.4506], [-0.0777, 1.3823, 0.4594], [-0.051, 1.3823, 0.4676], [-0.371, 1.359, 0.3517], [-0.3443, 1.359, 0.3639], [-0.3177, 1.359, 0.373], [-0.291, 1.359, 0.3826], [-0.2643, 1.359, 0.3915], [-0.2377, 1.359, 0.4086], [-0.211, 1.359, 0.4], [-0.1843, 1.359, 0.4015], [-0.1577, 1.359, 0.4178], [-0.131, 1.359, 0.437], [-0.1043, 1.359, 0.4446], [-0.0777, 1.359, 0.4545], [-0.051, 1.359, 0.4646], [-0.371, 1.3357, 0.3513], [-0.3443, 1.3357, 0.3619], [-0.3177, 1.3357, 0.3706], [-0.291, 1.3357, 0.374], [-0.2643, 1.3357, 0.3979], [-0.2377, 1.3357, 0.4124], [-0.211, 1.3357, 0.4192], [-0.1843, 1.3357, 0.4223], [-0.1577, 1.3357, 0.4238], [-0.131, 1.3357, 0.4191], [-0.1043, 1.3357, 0.4397], [-0.0777, 1.3357, 0.4498], [-0.051, 1.3357, 0.46], [-0.371, 1.3123, 0.3501], [-0.3443, 1.3123, 0.3592], [-0.3177, 1.3123, 0.3642], [-0.291, 1.3123, 0.381], [-0.2643, 1.3123, 0.4015], [-0.2377, 1.3123, 0.4155], [-0.211, 1.3123, 0.426], [-0.1843, 1.3123, 0.4276], [-0.1577, 1.3123, 0.4275], [-0.131, 1.3123, 0.4236], [-0.1043, 1.3123, 0.4173], [-0.0777, 1.3123, 0.4452], [-0.051, 1.3123, 0.4554], [-0.371, 1.289, 0.3474], [-0.3443, 1.289, 0.3564], [-0.3177, 1.289, 0.3562], [-0.291, 1.289, 0.3832], [-0.2643, 1.289, 0.4026], [-0.2377, 1.289, 0.4157], [-0.211, 1.289, 0.4277], [-0.1843, 1.289, 0.4301], [-0.1577, 1.289, 0.4294], [-0.131, 1.289, 0.4266], [-0.1043, 1.289, 0.4184], [-0.0777, 1.289, 0.44], [-0.051, 1.289, 0.4506], [-0.371, 1.2657, 0.3448], [-0.3443, 1.2657, 0.3536], [-0.3177, 1.2657, 0.3506], [-0.291, 1.2657, 0.3798], [-0.2643, 1.2657, 0.3988], [-0.2377, 1.2657, 0.4141], [-0.211, 1.2657, 0.4262], [-0.1843, 1.2657, 0.4296], [-0.1577, 1.2657, 0.4291], [-0.131, 1.2657, 0.4263], [-0.1043, 1.2657, 0.4177], [-0.0777, 1.2657, 0.4342], [-0.051, 1.2657, 0.4459], [-0.371, 1.2423, 0.3422], [-0.3443, 1.2423, 0.3507], [-0.3177, 1.2423, 0.3461], [-0.291, 1.2423, 0.3712], [-0.2643, 1.2423, 0.3914], [-0.2377, 1.2423, 0.4058], [-0.211, 1.2423, 0.4198], [-0.1843, 1.2423, 0.4239], [-0.1577, 1.2423, 0.4255], [-0.131, 1.2423, 0.4212], [-0.1043, 1.2423, 0.4155], [-0.0777, 1.2423, 0.4319], [-0.051, 1.2423, 0.4426], [-0.371, 1.219, 0.339], [-0.3443, 1.219, 0.3473], [-0.3177, 1.219, 0.3497], [-0.291, 1.219, 0.357], [-0.2643, 1.219, 0.3791], [-0.2377, 1.219, 0.3925], [-0.211, 1.219, 0.405], [-0.1843, 1.219, 0.4137], [-0.1577, 1.219, 0.4149], [-0.131, 1.219, 0.4118], [-0.1043, 1.219, 0.4085], [-0.0777, 1.219, 0.4304], [-0.051, 1.219, 0.4417], [-0.371, 1.1957, 0.3357], [-0.3443, 1.1957, 0.346], [-0.3177, 1.1957, 0.3509], [-0.291, 1.1957, 0.3538], [-0.2643, 1.1957, 0.3641], [-0.2377, 1.1957, 0.3777], [-0.211, 1.1957, 0.3908], [-0.1843, 1.1957, 0.3989], [-0.1577, 1.1957, 0.402], [-0.131, 1.1957, 0.4026], [-0.1043, 1.1957, 0.4242], [-0.0777, 1.1957, 0.4363], [-0.051, 1.1957, 0.4483], [-0.371, 1.1723, 0.3338], [-0.3443, 1.1723, 0.3487], [-0.3177, 1.1723, 0.3724], [-0.291, 1.1723, 0.3892], [-0.2643, 1.1723, 0.3985], [-0.2377, 1.1723, 0.4022], [-0.211, 1.1723, 0.4076], [-0.1843, 1.1723, 0.4123], [-0.1577, 1.1723, 0.4167], [-0.131, 1.1723, 0.4232], [-0.1043, 1.1723, 0.4316], [-0.0777, 1.1723, 0.4438], [-0.051, 1.1723, 0.4567], [-0.371, 1.149, 0.3364], [-0.3443, 1.149, 0.3703], [-0.3177, 1.149, 0.3958], [-0.291, 1.149, 0.4102], [-0.2643, 1.149, 0.4181], [-0.2377, 1.149, 0.4199], [-0.211, 1.149, 0.4191], [-0.1843, 1.149, 0.4232], [-0.1577, 1.149, 0.4272], [-0.131, 1.149, 0.4319], [-0.1043, 1.149, 0.436], [-0.0777, 1.149, 0.4522], [-0.051, 1.149, 0.4657]]}, "eyeR": {"cx": 0.217, "cy": 1.292, "hw": 0.16, "hh": 0.14, "nx": 12, "ny": 12, "pts": [[0.057, 1.432, 0.4654], [0.0837, 1.432, 0.4597], [0.1103, 1.432, 0.4533], [0.137, 1.432, 0.4456], [0.1637, 1.432, 0.4329], [0.1903, 1.432, 0.4189], [0.217, 1.432, 0.4067], [0.2437, 1.432, 0.3946], [0.2703, 1.432, 0.3836], [0.297, 1.432, 0.3747], [0.3237, 1.432, 0.3685], [0.3503, 1.432, 0.3578], [0.377, 1.432, 0.3337], [0.057, 1.4087, 0.4682], [0.0837, 1.4087, 0.4624], [0.1103, 1.4087, 0.4564], [0.137, 1.4087, 0.4491], [0.1637, 1.4087, 0.4364], [0.1903, 1.4087, 0.4258], [0.217, 1.4087, 0.4152], [0.2437, 1.4087, 0.4022], [0.2703, 1.4087, 0.3862], [0.297, 1.4087, 0.3738], [0.3237, 1.4087, 0.3666], [0.3503, 1.4087, 0.3565], [0.377, 1.4087, 0.3382], [0.057, 1.3853, 0.4659], [0.0837, 1.3853, 0.4574], [0.1103, 1.3853, 0.4498], [0.137, 1.3853, 0.4425], [0.1637, 1.3853, 0.4352], [0.1903, 1.3853, 0.4212], [0.217, 1.3853, 0.4118], [0.2437, 1.3853, 0.4078], [0.2703, 1.3853, 0.3919], [0.297, 1.3853, 0.3746], [0.3237, 1.3853, 0.3642], [0.3503, 1.3853, 0.3551], [0.377, 1.3853, 0.3425], [0.057, 1.362, 0.4622], [0.0837, 1.362, 0.4526], [0.1103, 1.362, 0.4427], [0.137, 1.362, 0.4321], [0.1637, 1.362, 0.4114], [0.1903, 1.362, 0.4135], [0.217, 1.362, 0.4116], [0.2437, 1.362, 0.4025], [0.2703, 1.362, 0.3864], [0.297, 1.362, 0.3759], [0.3237, 1.362, 0.3628], [0.3503, 1.362, 0.3539], [0.377, 1.362, 0.343], [0.057, 1.3387, 0.4586], [0.0837, 1.3387, 0.4481], [0.1103, 1.3387, 0.4372], [0.137, 1.3387, 0.4147], [0.1637, 1.3387, 0.4198], [0.1903, 1.3387, 0.4214], [0.217, 1.3387, 0.4198], [0.2437, 1.3387, 0.4121], [0.2703, 1.3387, 0.3948], [0.297, 1.3387, 0.3742], [0.3237, 1.3387, 0.3626], [0.3503, 1.3387, 0.3532], [0.377, 1.3387, 0.3432], [0.057, 1.3153, 0.4542], [0.0837, 1.3153, 0.4435], [0.1103, 1.3153, 0.4221], [0.137, 1.3153, 0.4205], [0.1637, 1.3153, 0.4256], [0.1903, 1.3153, 0.4268], [0.217, 1.3153, 0.4243], [0.2437, 1.3153, 0.4162], [0.2703, 1.3153, 0.402], [0.297, 1.3153, 0.3753], [0.3237, 1.3153, 0.3626], [0.3503, 1.3153, 0.3532], [0.377, 1.3153, 0.3437], [0.057, 1.292, 0.4488], [0.0837, 1.292, 0.4374], [0.1103, 1.292, 0.4173], [0.137, 1.292, 0.4247], [0.1637, 1.292, 0.4296], [0.1903, 1.292, 0.4301], [0.217, 1.292, 0.426], [0.2437, 1.292, 0.4179], [0.2703, 1.292, 0.4039], [0.297, 1.292, 0.3801], [0.3237, 1.292, 0.3611], [0.3503, 1.292, 0.3529], [0.377, 1.292, 0.3433], [0.057, 1.2687, 0.4438], [0.0837, 1.2687, 0.4331], [0.1103, 1.2687, 0.4201], [0.137, 1.2687, 0.4253], [0.1637, 1.2687, 0.4294], [0.1903, 1.2687, 0.4291], [0.217, 1.2687, 0.4236], [0.2437, 1.2687, 0.4148], [0.2703, 1.2687, 0.4008], [0.297, 1.2687, 0.3776], [0.3237, 1.2687, 0.3582], [0.3503, 1.2687, 0.3516], [0.377, 1.2687, 0.3419], [0.057, 1.2453, 0.4394], [0.0837, 1.2453, 0.4291], [0.1103, 1.2453, 0.4188], [0.137, 1.2453, 0.423], [0.1637, 1.2453, 0.4251], [0.1903, 1.2453, 0.4238], [0.217, 1.2453, 0.419], [0.2437, 1.2453, 0.4089], [0.2703, 1.2453, 0.3942], [0.297, 1.2453, 0.3703], [0.3237, 1.2453, 0.3565], [0.3503, 1.2453, 0.35], [0.377, 1.2453, 0.3402], [0.057, 1.222, 0.4393], [0.0837, 1.222, 0.4285], [0.1103, 1.222, 0.4136], [0.137, 1.222, 0.4165], [0.1637, 1.222, 0.4176], [0.1903, 1.222, 0.4157], [0.217, 1.222, 0.4091], [0.2437, 1.222, 0.3993], [0.2703, 1.222, 0.3828], [0.297, 1.222, 0.3586], [0.3237, 1.222, 0.3541], [0.3503, 1.222, 0.3483], [0.377, 1.222, 0.338], [0.057, 1.1987, 0.445], [0.0837, 1.1987, 0.4331], [0.1103, 1.1987, 0.4186], [0.137, 1.1987, 0.4077], [0.1637, 1.1987, 0.4063], [0.1903, 1.1987, 0.4028], [0.217, 1.1987, 0.3944], [0.2437, 1.1987, 0.3841], [0.2703, 1.1987, 0.3669], [0.297, 1.1987, 0.3577], [0.3237, 1.1987, 0.3536], [0.3503, 1.1987, 0.3461], [0.377, 1.1987, 0.3352], [0.057, 1.1753, 0.4534], [0.0837, 1.1753, 0.4407], [0.1103, 1.1753, 0.4277], [0.137, 1.1753, 0.4208], [0.1637, 1.1753, 0.415], [0.1903, 1.1753, 0.4091], [0.217, 1.1753, 0.4032], [0.2437, 1.1753, 0.3982], [0.2703, 1.1753, 0.3902], [0.297, 1.1753, 0.3767], [0.3237, 1.1753, 0.3608], [0.3503, 1.1753, 0.3474], [0.377, 1.1753, 0.3336], [0.057, 1.152, 0.4617], [0.0837, 1.152, 0.4483], [0.1103, 1.152, 0.4351], [0.137, 1.152, 0.429], [0.1637, 1.152, 0.4253], [0.1903, 1.152, 0.421], [0.217, 1.152, 0.4165], [0.2437, 1.152, 0.417], [0.2703, 1.152, 0.4107], [0.297, 1.152, 0.4004], [0.3237, 1.152, 0.3815], [0.3503, 1.152, 0.3585], [0.377, 1.152, 0.3315]]}, "smile": {"y0": 1.081, "dy": 0.056, "hw": 0.106}, "eyes": {"L": [-0.211, 1.289, 0.124, 0.107], "R": [0.217, 1.292, 0.124, 0.108]}, "skin": "#c6362c"}; // mond en ogen, gemeten aan het model (modelcoördinaten: hoogte 2, voorkant +z)
const T=window.THREE,$=id=>document.getElementById(id);
const SC=["verleden","heden","toekomst"];

// ===== Renderer, licht en decor =====
const renderer=new T.WebGLRenderer({canvas:$("c"),antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputEncoding=T.sRGBEncoding;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,60);
{const es=new T.Scene(),c=document.createElement("canvas");c.width=64;c.height=256;const g=c.getContext("2d"),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,"#fff6f2");gr.addColorStop(.55,"#ffd9df");gr.addColorStop(1,"#7a5a52");g.fillStyle=gr;g.fillRect(0,0,64,256);
 const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;es.add(new T.Mesh(new T.SphereGeometry(10,32,16),new T.MeshBasicMaterial({side:T.BackSide,map:tx})));
 const box=(w,h,p,k)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(0xffffff).multiplyScalar(k),side:T.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);es.add(m);};
 box(4,3,[4,6,6],2.4);box(2.5,6,[-7,2,-5],1.7);box(6,1.5,[-5,-1,6],.8);
 const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(es,.04).texture;pm.dispose();}
scene.add(new T.HemisphereLight(0xfff6f2,0x8a5a5a,.55));
const key=new T.DirectionalLight(0xfff8f0,1.25);key.position.set(2.5,4,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);
Object.assign(key.shadow.camera,{left:-2.2,right:2.2,top:2.4,bottom:-2.2,near:1,far:15});key.shadow.bias=-.0006;key.shadow.normalBias=.02;scene.add(key);
const rim=new T.DirectionalLight(0xffc0cc,1.0);rim.position.set(-4,2,-3);scene.add(rim);
const rim2=new T.DirectionalLight(0xfff0e0,.5);rim2.position.set(4,1,-3);scene.add(rim2);
const FOOT_Y=-1.5,HEIGHT=2.7;
const pivot=new T.Group();scene.add(pivot);
{const c=document.createElement("canvas");c.width=c.height=128;const g=c.getContext("2d"),rg=g.createRadialGradient(64,64,4,64,64,62);rg.addColorStop(0,"rgba(40,8,16,.5)");rg.addColorStop(1,"rgba(40,8,16,0)");g.fillStyle=rg;g.fillRect(0,0,128,128);
 const sh=new T.Mesh(new T.PlaneGeometry(2.6,2.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=FOOT_Y+.005;pivot.add(sh);
 const fl=new T.Mesh(new T.PlaneGeometry(8,8),new T.ShadowMaterial({opacity:.2}));fl.rotation.x=-Math.PI/2;fl.position.y=FOOT_Y;fl.receiveShadow=true;pivot.add(fl);}
function fit(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
 const d=Math.max(8.2,7.6/cam.aspect);cam.position.set(0,.1,d);cam.lookAt(0,-.4,0);}
addEventListener("resize",fit);fit();

// ===== Laden =====
// onProg(binnen, totaal) in bytes; zonder content-length pas aan het eind
async function fetchBuf(url,onProg){const r=await fetch(url);if(!r.ok)throw new Error("HTTP "+r.status+" bij "+url);
 const total=+r.headers.get("content-length")||0;if(!r.body||!total||!onProg){const b=await r.arrayBuffer();onProg&&onProg(b.byteLength,b.byteLength);return b;}
 const rd=r.body.getReader(),parts=[];let got=0;for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;onProg(got,total);}
 const out=new Uint8Array(got);let o=0;for(const p of parts){out.set(p,o);o+=p.length;}return out.buffer;}
let model=null,body=null,mixer=null,ready=false,hipsLock=null;const actions={};
const fbxLoader=new T.FBXLoader();
function lockHips(clip){for(const tr of clip.tracks){if(/Hips\.position$/.test(tr.name)){const v=tr.values;if(!hipsLock)hipsLock=[v[0],v[2]];for(let i=0;i<v.length;i+=3){v[i]=hipsLock[0];v[i+2]=hipsLock[1];}}}return clip;}
// Laadvoortgang voor het laadscherm: bytes van model + animaties tellen voor 90%, daarna verwerken van model en animaties elk 5%.
const CLIPS=["wave","talk","think","talk2","point","shrug","happy"],prog={},stap={model:false,clips:false};
function showProgress(){if($("loader").classList.contains("fout"))return; // na een laadfout de melding laten staan
 let got=0,tot=0;for(const k in prog){const[g,t]=prog[k];got+=g;tot+=Math.max(g,t);}
 const pct=Math.round(Math.min(1,(tot?got/tot:0)*.9+(stap.model?.05:0)+(stap.clips?.05:0))*100);
 $("ldFill").style.width=pct+"%";$("ldBar").setAttribute("aria-valuenow",String(pct));$("ldPct").textContent=pct+"%";$("loadBar").style.width=pct+"%";
 if(tot&&got>=tot&&!stap.clips)$("ldText").textContent="Bijna klaar…";}
const track=k=>(g,t)=>{prog[k]=[g,t];showProgress();};
// alles tegelijk downloaden (dan zijn de totalen snel bekend), daarna op volgorde verwerken
async function loadAll(){const bufs={};
 for(const k of ["idle",...CLIPS])if(ASSETS[k]){prog[k]=[0,0];bufs[k]=fetchBuf(ASSETS[k],track(k));}
 for(const k of CLIPS)if(bufs[k])bufs[k]=bufs[k].catch(e=>{console.warn("animatie",k,e);return null;}); // een animatie mag ontbreken
 const buf=await bufs.idle;await new Promise(r=>setTimeout(r,30)); // scherm even bijwerken voor het zware verwerken
 await loadModel(buf);stap.model=true;showProgress();
 await loadClips(bufs);stap.clips=true;showProgress();}
async function loadModel(buf){
 const fbx=fbxLoader.parse(buf,"");
 let needTex=false;
 fbx.traverse(o=>{if(o.isMesh){body=o;const old=Array.isArray(o.material)?o.material[0]:o.material,map=old&&old.map;if(map){map.encoding=T.sRGBEncoding;map.anisotropy=8;map.format=T.RGBFormat;}else needTex=true;
  o.material=new T.MeshStandardMaterial({map:map||null,color:map?0xffffff:0xd8323f,skinning:!!o.isSkinnedMesh,roughness:.55,metalness:0,envMapIntensity:.55,side:T.DoubleSide});
  o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;}});
 // schalen: hoogte 2,7, voeten op de grond, gecentreerd
 fbx.updateMatrixWorld(true);let box=new T.Box3().setFromObject(fbx);fbx.scale.multiplyScalar(HEIGHT/(box.max.y-box.min.y));fbx.updateMatrixWorld(true);
 box=new T.Box3().setFromObject(fbx);fbx.position.x-=(box.min.x+box.max.x)/2;fbx.position.z-=(box.min.z+box.max.z)/2;fbx.position.y+=FOOT_Y-box.min.y;
 pivot.add(fbx);model=fbx;fbx.updateMatrixWorld(true);
 mixer=new T.AnimationMixer(fbx);mixer.addEventListener("finished",onFinished);
 if(fbx.animations[0]){const c=lockHips(fbx.animations[0]);c.name="idle";actions.idle=mixer.clipAction(c);}
 buildFace();
 // kleuren controleren: laadt de textuur uit het FBX-bestand niet, dan die uit aardbei.glb
 if(needTex)loadTexFallback();else setTimeout(()=>{const m=body&&body.material.map,im=m&&m.image;if(!im||!(im.naturalWidth||im.width))loadTexFallback();},2500);
 if(actions.idle){cur=actions.idle;actions.idle.play();}
 $("loadBar").style.width="100%";ready=true;
}
let texFallback=false;
function loadTexFallback(){if(texFallback||!ASSETS.glb)return;texFallback=true;new T.GLTFLoader().load(ASSETS.glb,g=>{g.scene.traverse(o=>{if(o.isMesh&&o.material.map&&body){const m=o.material.map;m.encoding=T.sRGBEncoding;m.format=T.RGBFormat;m.flipY=true;m.needsUpdate=true;body.material.map=m;body.material.color.set(0xffffff);body.material.needsUpdate=true;}});});}
async function loadClips(bufs){for(const k of CLIPS){const buf=bufs[k]&&await bufs[k];if(!buf)continue;
 try{const g=fbxLoader.parse(buf,"");const c=g.animations[0];if(c){c.name=k;lockHips(c);actions[k]=mixer.clipAction(c);}}catch(e){console.warn("animatie",k,e);}}}

// ===== Animaties: rustig wisselen tussen basis en gebaren =====
let cur=null,base="idle",shot=null;
function fadeTo(a,once){if(!a)return;if(cur===a&&!once)return;a.reset();a.setLoop(once?T.LoopOnce:T.LoopRepeat,Infinity);a.clampWhenFinished=!!once;a.setEffectiveWeight(1);a.fadeIn(.45).play();if(cur&&cur!==a)cur.fadeOut(.45);cur=a;}
function setBase(n){if(!actions[n])n=(n==="talk2"&&actions.talk)?"talk":(actions[n]?n:"idle");if(n===base&&(cur===actions[n]||shot))return;base=n;if(!shot)fadeTo(actions[n]);}
function gesture(n){const a=actions[n];if(!a)return;shot=a;fadeTo(a,true);}
function onFinished(e){if(e.action!==shot)return;shot=null;const a=actions[base]||actions.idle;if(cur===a){a.reset();a.setLoop(T.LoopRepeat,Infinity);a.clampWhenFinished=false;a.play();}else fadeTo(a);}
const GESTURE={zwaai:"wave",wijs:"point",schouders:"shrug",blij:"happy",knik:"think"};

// ===== Gezicht: mond en oogleden die met het lijf mee vervormen =====
let mouth=null,lids=[];
function overlay(grid,w,h){const c=document.createElement("canvas");c.width=w;c.height=h;const tex=new T.CanvasTexture(c);tex.encoding=T.sRGBEncoding;
 const{nx,ny,pts}=grid,pos=[],uv=[],idx=[];pts.forEach((p,i)=>{pos.push(...p);uv.push((i%(nx+1))/nx,1-Math.floor(i/(nx+1))/ny);});
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;idx.push(a,b,a+1,a+1,b,b+1);}
 const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
 return{c,g:c.getContext("2d"),tex,geo,grid};}
function buildFace(){if(!body)return;
 const isSk=!!body.isSkinnedMesh,P=body.geometry.attributes.position;body.geometry.computeBoundingBox();const bb=body.geometry.boundingBox;
 const zUp=(bb.max.z-bb.min.z)>(bb.max.y-bb.min.y);const sc=(zUp?(bb.max.z-bb.min.z):(bb.max.y-bb.min.y))/2;
 const toRaw=p=>zUp?[p[0]*sc,-p[2]*sc,p[1]*sc+bb.min.z]:[p[0]*sc,p[1]*sc+bb.min.y,p[2]*sc];
 // kandidaat-vertices rond het gezicht
 const cand=[];for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);const up=zUp?(z-bb.min.z)/sc:(y-bb.min.y)/sc,front=zUp?-y/sc:z/sc;if(up>.85&&up<1.6&&front>.15)cand.push(i);}
 const SI=isSk?body.geometry.attributes.skinIndex:null,SW=isSk?body.geometry.attributes.skinWeight:null;
 function make(o,name){const raw=[],si=[],sw=[];for(let i=0;i<o.grid.pts.length;i++){const r=toRaw(o.grid.pts[i]);raw.push(...r);
   if(isSk){let best=-1,bd=1e9;for(const k of cand){const dx=P.getX(k)-r[0],dy=P.getY(k)-r[1],dz=P.getZ(k)-r[2],d=dx*dx+dy*dy+dz*dz;if(d<bd){bd=d;best=k;}}
    si.push(SI.getX(best),SI.getY(best),SI.getZ(best),SI.getW(best));sw.push(SW.getX(best),SW.getY(best),SW.getZ(best),SW.getW(best));}}
  o.geo.setAttribute("position",new T.Float32BufferAttribute(raw,3));o.geo.computeVertexNormals();
  if(isSk){o.geo.setAttribute("skinIndex",new T.Uint16BufferAttribute(si,4));o.geo.setAttribute("skinWeight",new T.Float32BufferAttribute(sw,4));}
  const mat=new T.MeshStandardMaterial({map:o.tex,transparent:true,depthWrite:false,roughness:.5,metalness:0,envMapIntensity:.55,skinning:isSk,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4});
  const m=isSk?new T.SkinnedMesh(o.geo,mat):new T.Mesh(o.geo,mat);m.name=name;m.frustumCulled=false;m.renderOrder=2;
  m.position.copy(body.position);m.quaternion.copy(body.quaternion);m.scale.copy(body.scale);body.parent.add(m);
  if(isSk)m.bind(body.skeleton,body.bindMatrix);o.mesh=m;return o;}
 mouth=make(overlay(FACE.mouth,256,150),"mond");
 lids=[make(overlay(FACE.eyeL,128,112),"ooglidL"),make(overlay(FACE.eyeR,128,112),"ooglidR")];
 lids[0].eye=FACE.eyes.L;lids[1].eye=FACE.eyes.R;lids.forEach(l=>l.last=-1);mouth.last="";}
// mond tekenen: open mondje onder de geschilderde glimlach
function drawMouth(open,wid){const o=mouth,g=o.g,{cx,cy,hw:GW,hh:GH}=o.grid,W=o.c.width,H=o.c.height;g.clearRect(0,0,W,H);o.tex.needsUpdate=true;if(open<.03)return;
 const S=FACE.smile,PX=x=>(x-(cx-GW))/(2*GW)*W,PY=y=>(cy+GH-y)/(2*GH)*H,sy=x=>S.y0+S.dy*Math.pow(x/S.hw,2);
 const hw=S.hw*(.6+.32*Math.min(1.4,wid)*(.7+.3*open)),depth=.085*open,N=24;
 const path=()=>{g.beginPath();for(let i=0;i<=N;i++){const x=-hw+2*hw*i/N;g[i?"lineTo":"moveTo"](PX(x),PY(sy(x)+.006));}for(let i=N;i>=0;i--){const x=-hw+2*hw*i/N;g.lineTo(PX(x),PY(sy(x)-depth*(1-Math.pow(x/hw,2))));}g.closePath();};
 path();g.fillStyle="#3d0810";g.fill();g.save();path();g.clip();
 g.fillStyle="#ff7088";g.beginPath();g.ellipse(PX(0),PY(sy(0)-depth*.95),PX(hw*.55)-PX(0),Math.max(2,PY(0)-PY(depth*.45)),0,0,7);g.fill();
 if(open>.35){g.strokeStyle="#fff6f0";g.lineWidth=PY(0)-PY(.012);g.beginPath();for(let i=0;i<=N;i++){const x=-hw*.8+1.6*hw*i/N;g[i?"lineTo":"moveTo"](PX(x),PY(sy(x)+.003));}g.stroke();}
 g.restore();path();g.strokeStyle="#5a0a16";g.lineWidth=3;g.stroke();}
// ooglid tekenen: huidkleurig lid dat van boven over het oog zakt
function drawLid(o,amt){const g=o.g,{cx,cy,hw:GW,hh:GH}=o.grid,W=o.c.width,H=o.c.height,[ex,ey,rx,ry]=o.eye;g.clearRect(0,0,W,H);o.tex.needsUpdate=true;if(amt<.02)return;
 const PX=x=>(x-(cx-GW))/(2*GW)*W,PY=y=>(cy+GH-y)/(2*GH)*H,X=PX(ex),Y=PY(ey),RX=PX(ex+rx*1.1)-X,RY=PY(ey-ry*1.14)-Y;
 const edge=Y-RY+2*RY*Math.min(1,amt);
 g.save();g.beginPath();g.ellipse(X,Y,RX,RY,0,0,7);g.clip();
 const gr=g.createLinearGradient(0,Y-RY,0,edge);gr.addColorStop(0,FACE.skin);gr.addColorStop(1,"#b42a26");g.fillStyle=gr;
 g.beginPath();g.moveTo(X-RX-2,Y-RY-2);g.lineTo(X+RX+2,Y-RY-2);g.lineTo(X+RX+2,edge-RY*.18);g.quadraticCurveTo(X,edge+RY*.22,X-RX-2,edge-RY*.18);g.closePath();g.fill();
 g.strokeStyle="#3a0a10";g.lineWidth=Math.max(2,W*.03);g.beginPath();g.moveTo(X-RX,edge-RY*.18);g.quadraticCurveTo(X,edge+RY*.22,X+RX,edge-RY*.18);g.stroke();g.restore();}

// ===== Toestand =====
let paused=false,pauseAt=0,mood="happy",moodT=0,talking=false,busy=false,history=[],TL=null,tlStart=0,spd=1,ti=0,lastB=null,mO=0,mW=1,blinkT=-1e9,nextBlink=2500,started=false;
const LID={happy:0,excited:0,surprised:0,sad:.38,wink:0,think:.22};let lidS=0,wink=0;
const ptr={x:0,y:0};addEventListener("pointermove",e=>{ptr.x=Math.max(-1,Math.min(1,e.clientX/innerWidth*2-1));ptr.y=Math.max(-1,Math.min(1,1-e.clientY/innerHeight*2));});
function setMood(m){mood=LID[m]!==undefined?m:"happy";moodT=performance.now();if(m==="wink")wink=performance.now();}
function setScene(n){if(n==null||isNaN(n))return;[0,1,2].forEach(i=>$("bg"+i).classList.toggle("on",i===n));document.querySelectorAll(".seg button").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.s===n)));}
function setStatus(t,live){$("status").textContent=t;$("dot").classList.toggle("live",!!live);}
function updateBase(){try{updateCtl();}catch(e){}setBase(busy||wachtStem?"think":talking?((mood==="excited"||mood==="happy")?"talk2":"talk"):"idle");}

// ===== Render-lus =====
let last=performance.now(),offX=0,yaw=0;
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 if(mixer)mixer.update(dt);
 if(mood!=="happy"&&((!talking&&!busy&&now-moodT>1800)||now-moodT>9000))mood="happy";
 // positie: op het startscherm staat de gids rechts
 const tx=(!started&&innerWidth>900)?Math.min(1.6,innerWidth/innerHeight*.75):0;offX+=(tx-offX)*(1-Math.exp(-4*dt));pivot.position.x=offX;
 yaw+=((ptr.x*.28+(talking?Math.sin(now/900)*.05:0))-yaw)*(1-Math.exp(-3*dt));pivot.rotation.y=yaw;
 // lipsync
 let o=0,w=1;
 if(talking&&TL&&!paused){const A=TL.tl,pos=(now-tlStart)*spd;while(ti<A.length-1&&A[ti+1].t<=pos)ti++;while(ti>0&&A[ti].t>pos)ti--;
  const it=A[ti],nx=A[Math.min(ti+1,A.length-1)];if(pos>TL.total)o=TL.tts?.14+.22*Math.abs(Math.sin(now/95)):0;else{const f=Math.max(0,Math.min(1,(pos-(it.t+it.d*.55))/Math.max(1,it.d*.45)));o=it.o*(1-f)+nx.o*f;w=it.w*(1-f)+nx.w*f;}}
 mO+=(o-mO)*(1-Math.exp(-30*dt));mW+=(w-mW)*(1-Math.exp(-20*dt));
 if(mouth){const k=(Math.round(mO*30)/30)+"|"+(Math.round(mW*10)/10);if(k!==mouth.last){mouth.last=k;drawMouth(Math.round(mO*30)/30,Math.round(mW*10)/10);}}
 // knipperen en stemming in de oogleden
 if(now>nextBlink){blinkT=now;nextBlink=now+(Math.random()<.18?320:2400+Math.random()*3200);}
 const bl=Math.max(0,1-Math.abs((now-blinkT-70)/70));lidS+=((LID[mood]||0)-lidS)*(1-Math.exp(-6*dt));
 const wk=Math.max(0,1-Math.abs((now-wink-350)/350));
 lids.forEach((l,i)=>{const a=Math.round(Math.max(bl,lidS,i===0?wk:0)*24)/24;if(a!==l.last){l.last=a;drawLid(l,a);}});
 renderer.render(scene,cam);requestAnimationFrame(frame);}
requestAnimationFrame(frame);

// ===== Stem: Azure (via /api/tts) met browserstem als terugval =====
const VOW={a:[.9,1.05],e:[.5,1.25],i:[.3,1.35],o:[.65,.55],u:[.4,.45],y:[.3,1.3]};
function buildTL(text){const tl=[];let t=0,prev=" ";
 for(let ci=0;ci<text.length;ci++){const c=text[ci].toLowerCase();let o=.16,w=1,d=55;
  if(VOW[c]){[o,w]=VOW[c];d=c===prev?40:95;}else if("bpm".includes(c)){o=0;w=.9;d=65;}else if("fv".includes(c)){o=.1;w=1.1;d=60;}else if(c==="w"){o=.2;w=.6;d=60;}
  else if(c===" "){o=.04;d=30;}else if(",;:".includes(c)){o=0;d=150;}else if(".!?".includes(c)){o=0;d=300;}else if(!/[a-zëï]/.test(c)){o=0;d=0;}
  tl.push({ci,t,d,o,w});t+=d;prev=c;}return{tl,total:t};}
let curTTS=null,bVoices=[],tok=0,voiceKey=null;
// Tekst pas tonen als de stem begint: tot dan "Even denken…" en de nadenk-animatie.
// opStart draait bij de eerste startTL (audio of browserstem begint); naLog zet het antwoord in het transcript.
let wachtStem=false,opStart=null,naLog=null,wachtTekst="";
function flushLog(){if(naLog){const f=naLog;naLog=null;f();}}
function stopWachten(){wachtStem=false;opStart=null;flushLog();}
// Azure-stemmen bovenaan het stemmenmenu (de server accepteert alleen deze); standaard Fenna. De keuze wordt onthouden.
const AZURE=[{stem:"nl-NL-MaartenNeural",label:"Maarten (man)"},{stem:"nl-NL-FennaNeural",label:"Fenna (vrouw)"},{stem:"nl-NL-ColetteNeural",label:"Colette (vrouw)"}],DEFAULT_VOICE="a:nl-NL-FennaNeural";
try{voiceKey=localStorage.getItem("zoet_stem");}catch(e){}
// hoe natuurlijk klinkt een browserstem? neurale/online stemmen eerst, Nederland voor België
function vScore(v){const n=v.name.toLowerCase();let p=0;if(/natural|neural|online/.test(n))p+=100;if(/premium|enhanced|siri/.test(n))p+=70;if(/google/.test(n))p+=50;
 if(/fenna|maarten|colette|xander|ellen|claire/.test(n))p+=20;if(/compact|espeak|novelty/.test(n))p-=80;if(v.lang.toLowerCase().replace("_","-")==="nl-nl")p+=10;if(v.localService===false)p+=5;return p;}
function loadBrowserVoices(){if(!("speechSynthesis"in window))return;bVoices=(speechSynthesis.getVoices()||[]).filter(v=>v.lang.toLowerCase().startsWith("nl")).sort((a,b)=>vScore(b)-vScore(a));}
function voiceList(){const L=AZURE.map(x=>({key:"a:"+x.stem,type:"a",stem:x.stem,label:x.label}));
 bVoices.forEach(v=>L.push({key:"b:"+v.name,type:"b",v,label:v.name.replace(/^Microsoft |\s*\(.*\)|^Google /g,"").trim()||v.name}));return L;}
function curVoice(){const L=voiceList();if(!L.length)return null;return L.find(x=>x.key===voiceKey)||L.find(x=>x.key===DEFAULT_VOICE)||L[0];}
if("speechSynthesis"in window){loadBrowserVoices();speechSynthesis.onvoiceschanged=loadBrowserVoices;}
const clean=t=>t.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu,"").replace(/[*_#`]/g,"").replace(/\s+/g," ").trim();
function startTL(text,isTts){if(opStart){const f=opStart;opStart=null;f();}wachtStem=false;TL=buildTL(text);TL.tts=isTts;ti=0;spd=1;tlStart=performance.now();talking=true;updateBase();setStatus("Praat",true);}
function stopTalk(){paused=false;talking=false;TL=null;updateBase();setStatus("Klaar",false);}
// Uitspraak voor de browserstem (Nederlands): ’t Zoet klonk als "tee zoet". Alleen wat de stem hoort verandert;
// de tekst op het scherm blijft "’t Zoet". STEK wordt "Stek" (het woord, geen letters). De Azure-stem regelt dit in server/tts.js.
const SPREEK_TZOET="Tsoet";
const spreekBrowser=(t,taal)=>!taal||taal.startsWith("nl")?t.replace(/['’‘`´]\s?t\s+zoet\b/gi,SPREEK_TZOET).replace(/\bSTEK\b/g,"Stek"):t;
function speakBrowser(text,my,done,taal){text=spreekBrowser(text,taal);
 if(!("speechSynthesis"in window)){startTL(text,false);setTimeout(()=>{if(my===tok){stopTalk();done&&done();}},TL.total+300);return;}
 try{speechSynthesis.cancel();speechSynthesis.resume();}catch(e){}if(!bVoices.length)loadBrowserVoices();
 const cv=curVoice(),u=new SpeechSynthesisUtterance(text);let v=cv&&cv.type==="b"?cv.v:bVoices[0];
 if(taal&&taal!=="nl"){const all=("speechSynthesis"in window&&speechSynthesis.getVoices())||[];v=all.filter(x=>x.lang.toLowerCase().startsWith(taal.slice(0,2))).sort((a,b)=>vScore(b)-vScore(a))[0]||null;u.lang=taal;}
 if(v)u.voice=v;if(!u.lang)u.lang=(v&&v.lang)||"nl-NL";u.rate=1;u.pitch=1.05;
 const b=buildTL(text);u.onboundary=e=>{if(!TL||TL.tts)return;let t=0;for(const x of b.tl){if(x.ci>=e.charIndex){t=x.t;break;}}tlStart=performance.now()-t;};
 let ended=false;const fin=()=>{if(ended||my!==tok)return;ended=true;stopTalk();done&&done();};
 u.onstart=()=>{if(my===tok)startTL(text,false);};u.onend=fin;u.onerror=fin;let left=Math.max(6000,buildTL(text).total*2.6+3000),lastT=performance.now();const guard=()=>{if(ended||my!==tok)return;const n=performance.now();if(!paused)left-=n-lastT;lastT=n;if(left<=0)fin();else setTimeout(guard,500);};setTimeout(guard,500);
 setTimeout(()=>{if(my===tok)speechSynthesis.speak(u);},60);}
// Azure-stem: per deel een MP3 van /api/tts. Lukt dat niet, dan geeft fetchTTS null en spreekt de browserstem dat deel.
const player=new Audio();let curAudio=null;
async function fetchTTS(text,taal,stem){try{const r=await fetch("/api/tts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text,taal,stem})});
 if(!r.ok)throw new Error("HTTP "+r.status);const b=await r.blob();if(!b.size)throw new Error("lege audio");return URL.createObjectURL(b);}
 catch(e){console.warn("Berrie: Azure-stem niet beschikbaar, browserstem als terugval.",e.message||e);return null;}}
function stopAudio(){const a=curAudio;if(!a)return;curAudio=null;a.onplay=a.ontimeupdate=a.onloadedmetadata=a.onended=a.onerror=null;try{a.pause();}catch(e){}}
// Speel één MP3 af en houd de lipsync-tijdlijn gelijk met audio.currentTime (zoals onPosition bij de Claude-stem).
function playAzure(url,text,my,done,fallback){stopAudio();const a=player;curAudio=a;let began=false,ended=false;
 const fin=ok=>{if(ended)return;ended=true;if(curAudio===a)stopAudio();URL.revokeObjectURL(url);if(my!==tok)return;if(ok){stopTalk();done();}else fallback();};
 // tijdlijn schalen naar de echte duur van de audio en meelopen met de afspeelpositie
 const sync=()=>{if(curAudio!==a||!TL||!TL.tts||paused)return;if(a.duration>0&&isFinite(a.duration))spd=TL.total/(a.duration*1000);tlStart=performance.now()-a.currentTime*1000;};
 a.onplay=()=>{if(my!==tok||began)return;began=true;startTL(text,true);sync();};
 a.ontimeupdate=sync;a.onloadedmetadata=sync;a.onended=()=>fin(true);a.onerror=()=>fin(began);
 a.src=url;a.play().catch(()=>{if(!began)fin(false);});}
// Speel een reeks delen af: tekst, stemming, decor en gebaar per deel
function perform(parts){const my=++tok;let i=0;
 // arm(k): toon deel k zodra de stem begint; lukt dat na 4 s niet (stem start niet), dan toch tonen
 const arm=k=>{const f=()=>{if(my!==tok)return;if(k===0)flushLog();show(k);};opStart=f;
  setTimeout(()=>{if(my===tok&&opStart===f){opStart=null;f();wachtStem=false;updateBase();if(!talking)setStatus("Klaar",false);}},4000);};
 const show=k=>{const x=parts[k];if(!x)return;$("capText").textContent=x.tekst;setMood(x.mood);
  const s=x.scene!=null?SC.indexOf(x.scene):-1;const changed=s>=0&&!$("bg"+s).classList.contains("on");if(s>=0)setScene(s);
  const gname=GESTURE[x.gebaar]||(changed?"point":(x.mood==="excited"&&Math.random()<.5?"happy":null));if(gname)gesture(gname);};
 const cv=curVoice();
 if(cv&&cv.type==="a"){stopAudio();try{speechSynthesis.cancel();}catch(e){}talking=false;TL=null;curTTS={my};updateBase();
  const say=k=>clean(parts[k].tekst)||parts[k].tekst,get=k=>parts[k]?fetchTTS(say(k),parts[k].taal,cv.stem):Promise.resolve(null);
  let pending=get(0);
  const nextA=async()=>{if(my!==tok)return;if(i>=parts.length){curTTS=null;updateCtl();return;}
   const k=i;const url=await pending;
   if(my!==tok){if(url)URL.revokeObjectURL(url);return;}
   pending=get(k+1); // volgende deel alvast ophalen terwijl dit deel speelt
   const done=()=>{i++;nextA();},viaBrowser=()=>speakBrowser(say(k),my,done,parts[k].taal);
   arm(k);if(url)playAzure(url,say(k),my,done,viaBrowser);else viaBrowser();};
  nextA();return;}
 const next=()=>{if(i>=parts.length||my!==tok)return;arm(i);speakBrowser(clean(parts[i].tekst)||parts[i].tekst,my,()=>{i++;next();},parts[i].taal);};next();}

// ===== Brein: centrale system prompt + kennisbank (uit data/systeemprompt.txt en data/kennisbank.json) =====
const SYSTEM=systeemprompt.trim();
const KB=kennisbank;
// Ophalen: eenvoudige trefwoordzoeker over de kennisbank. Draait echt in deze pagina, zonder externe databron.
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’'`‘]/g,"");
const STOP=new Set("de het een en of in op van voor met is zijn wat hoe wie waar wanneer waarom ik je jij jou mijn hier er dat die dit kan kunnen wordt worden gaat gaan ook nog al niet wel naar bij om te aan als dan over meer nu straks eigenlijk zoet".split(" "));
function retrieve(q,scene,k=6){const qn=norm(q),qt=qn.split(/[^a-z0-9]+/).filter(w=>w.length>2&&!STOP.has(w));
 const scored=KB.map(it=>{const kw=it.trefwoorden.map(norm),txt=norm(it.onderwerp+" "+it.tekst);let s=0;
  for(const x of kw)if(x.length>2&&qn.includes(x))s+=3;
  for(const w of qt){if(kw.some(x=>x.length>=4&&w.length>=4&&(x.startsWith(w.slice(0,5))||w.startsWith(x.slice(0,5)))))s+=2;else if(w.length>=4&&txt.includes(w.slice(0,6)))s+=1;}
  if(scene&&it.thema===scene)s+=1.5;return{it,s};}).sort((a,b)=>b.s-a.s);
 const out=scored.filter(x=>x.s>0).slice(0,k).map(x=>x.it);
 if(out.length<4&&scene)for(const x of scored)if(x.it.thema===scene&&!out.includes(x.it)&&out.length<4)out.push(x.it);
 for(const id of["v1","p1"]){const it=KB.find(x=>x.id===id);if(it&&!out.includes(it))out.push(it);}
 return out;}
const STATUS={"feit":"feit","vastgesteld besluit":"besluit","ambitie":"ambitie","voorstel":"voorstel","individueel perspectief":"ervaring","onzekerheid":"onzeker"};
function sourceList(ids){const seen=new Set(),out=[];for(const id of ids||[]){const it=KB.find(x=>x.id===id);if(!it||seen.has(it.brontitel))continue;seen.add(it.brontitel);out.push(it);}return out;}
// Bronnen standaard ingeklapt: een knopje "Bronnen (n)" klapt de lijst open en dicht. Geen bronnen: geen knopje.
let srcId=0;
function renderSources(el,items){el.textContent="";if(!items.length){el.hidden=true;return;}el.hidden=false;
 const btn=document.createElement("button"),list=document.createElement("div");
 btn.type="button";btn.className="srcToggle";btn.textContent="Bronnen ("+items.length+")";btn.setAttribute("aria-expanded","false");
 list.className="srcList";list.hidden=true;list.id="bronnen"+(++srcId);btn.setAttribute("aria-controls",list.id);
 btn.onclick=()=>{const open=list.hidden;list.hidden=!open;btn.setAttribute("aria-expanded",String(open));};
 el.append(btn,list);
 items.forEach(it=>{const a=document.createElement(it.bronlink&&/^https:\/\//.test(it.bronlink)?"a":"span");a.className="src";
  if(a.tagName==="A"){a.href=it.bronlink;a.target="_blank";a.rel="noopener";}
  const b=document.createElement("b");b.textContent=STATUS[it.status]||it.status;b.className="st st-"+(STATUS[it.status]||"x");
  a.append(b,document.createTextNode(" "+it.brontitel+" · "+it.bronorganisatie+(it.publicatiedatum&&it.publicatiedatum!=="onbekend"?", "+it.publicatiedatum:"")));list.appendChild(a);});}
// Taalmodel via onze eigen server (/api/chat): Gemini, dan Groq, dan Gemma. De sleutels staan alleen op de server.
async function askModel(system,user){let r;try{r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({system,user})});}catch(e){throw{code:"offline"};}
 let d={};try{d=await r.json();}catch(e){}if(!r.ok)throw{code:d.error||"unavailable"};console.info("Berrie: antwoord van",d.provider,"("+d.model+") in",d.ms,"ms");return d.text||"";}
function addMsg(who,text,items){const m=$("msgs"),e=m.querySelector(".empty");if(e)e.remove();const d=document.createElement("div");d.className="m "+(who==="u"?"u":"a");d.textContent=text;
 if(items&&items.length){const s=document.createElement("div");s.className="msrc";renderSources(s,items);d.appendChild(s);}m.appendChild(d);m.scrollTop=m.scrollHeight;}
let lastUser="";
async function reply(text){if(busy)return;stopWachten();busy=true;const myR=++tok;paused=false;stopAudio();curTTS=null;try{speechSynthesis.cancel();}catch(e){}talking=false;TL=null;
 setMood("think");updateBase();setStatus("Even denken…",true);$("capText").textContent="…";renderSources($("sources"),[]);history.push("Gebruiker: "+text);addMsg("u",text);let out;
 const sceneOn=[0,1,2].find(i=>$("bg"+i).classList.contains("on"));
 const items=retrieve(text+" "+lastUser,SC[sceneOn]);lastUser=text;
 const kennis=items.map(i=>"["+i.id+"] "+i.onderwerp+" (status: "+i.status+"; bron: "+i.bronorganisatie+", "+i.brontitel+", "+i.publicatiedatum+"; gebied: "+i.gebied+")\n"+i.tekst).join("\n\n");
 const onzeker=items.filter(i=>i.status==="onzekerheid");
 try{if(text.length>600)throw{code:"too_long"};const txt=await askModel(SYSTEM,"KENNISBANK-ITEMS VOOR DEZE VRAAG (alleen dit mag je als feitelijke basis gebruiken; gecontroleerd op "+KB[0].gecontroleerd+"):\n"+kennis+
  "\n\nGESPREK TOT NU TOE (alleen deze sessie):\n"+history.slice(-12).join("\n")+
  "\n\nOPDRACHT: antwoord als Berrie op de laatste regel van de gebruiker. Geef ALLEEN JSON zonder uitleg of backticks, in deze vorm: {\"taal\":\"nl\",\"delen\":[{\"tekst\":\"...\",\"mood\":\"happy|excited|surprised|sad|think|wink\",\"scene\":\"verleden|heden|toekomst\",\"gebaar\":\"zwaai|wijs|schouders|blij|knik|geen\"}],\"bronnen\":[\"id\"]}. "+
  "Lengte: bij een gewone vraag 2 tot 4 zinnen, samen ongeveer 40 tot 90 woorden; bij een uitdrukkelijke vraag om uitleg of meer details maximaal 6 zinnen, ongeveer 120 woorden; een groet of ja/nee-vraag kort. Verdeel dat over 1 tot 3 delen (meestal 1 of 2). "+
  "Opbouw: eerst het directe antwoord, dan 1 of 2 concrete details uit de kennisbank-items hierboven (een getal, jaartal, plek of naam), en waar het past een korte afsluiter: wat nog onzeker is, waar je meer vindt, of een vervolgvraag (niet elke keer). "+
  "Neem jaartallen, aantallen en de status (besluit, ambitie, voorstel) precies over uit de kennisbank; maak een besluit niet tot iets dat al gebeurt. "+
  "Vul bronnen altijd in met de id's van de gebruikte kennisbank-items zodra het antwoord feiten uit de kennisbank noemt, ook als het antwoord in een andere taal is. "+
  "Let op de tijd: wat volgens de kennisbank in het verleden gebeurde of bestond, beschrijf je in de verleden tijd met het jaartal; maak van een aankondiging of besluit geen voltooide gebeurtenis. "+
  "Geen inleiding, geen herhaling van de vraag, geen samenvatting, geen opsommingen, zonder links of bronnamen in de tekst. Kies per deel een passende emotie: rustig (think of sad) bij zorgen of negatieve ervaringen. Voeg scene alleen toe als het deel over het verleden, heden of de toekomst van ’t Zoet gaat. "+
  "Gebaar: zwaai bij begroeten of afscheid, wijs als je naar een plek in het gebied verwijst, schouders als iets onbekend of nog niet besloten is, blij bij goed nieuws, knik bij instemmen, anders geen. "+
  "Zet in bronnen de id's van de kennisbank-items waarop je feitelijke uitspraken rusten; laat bronnen leeg als je geen feiten noemt. taal is de taalcode van je antwoord. "+
  "Taal: antwoord in de taal waarin de laatste vraag van de gebruiker gesteld is (een Engelse vraag krijgt een Engels antwoord met taal \"en\", een Duitse vraag een Duits antwoord met \"de\"); is de vraag Nederlands of onduidelijk, antwoord dan in het Nederlands."+
  (onzeker.length?" Let op: "+onzeker.map(i=>"["+i.id+"]").join(", ")+" "+(onzeker.length>1?"hebben":"heeft")+" status onzekerheid. Noem je daar iets uit, presenteer het dan niet als feit maar zeg in één korte zin dat het nog niet zeker is, en zet die id in bronnen.":""));
  const m=txt.match(/\{[\s\S]*\}/);try{out=m?JSON.parse(m[0]):null;}catch(e2){out=null;}if(!out)out={delen:[{tekst:txt.trim()||"Daar moest ik even over nadenken. Vraag je het nog een keer?",mood:"think"}]};}
 catch(e){out={delen:[{tekst:e&&e.code==="rate_limited"?"Ik krijg nu veel vragen tegelijk. Probeer het over een minuutje nog eens.":e&&e.code==="too_long"?"Dat is een lange vraag. Kun je hem wat korter stellen?":"Ik kan nu even niet antwoorden. Probeer het over een momentje opnieuw.",mood:"sad",gebaar:"schouders"}],bronnen:[]};}
 let parts=(out.delen||[]).filter(x=>x&&typeof x.tekst==="string"&&x.tekst.trim());parts=parts.slice(0,3);if(!parts.length)parts=[{tekst:"Dat weet ik even niet. Vraag je het nog een keer?",mood:"think",gebaar:"schouders"}];
 const taal=typeof out.taal==="string"&&/^[a-z]{2}(-[A-Za-z]{2})?$/.test(out.taal)?out.taal:"nl";parts.forEach(p=>p.taal=taal);
 const src=sourceList(Array.isArray(out.bronnen)?out.bronnen.filter(id=>items.some(i=>i.id===id)):[]);
 const said=parts.map(x=>x.tekst).join(" ");history.push("Berrie: "+said);busy=false;
 const log=()=>{addMsg("a",said,src);renderSources($("sources"),src);};
 if(myR!==tok){log();$("capText").textContent=said;updateBase();setStatus("Gestopt",false);return;}
 naLog=log;wachtTekst=said;wachtStem=true;updateBase();perform(parts);}

// ===== Stop en pauze =====
// pauzeren kan bij de Azure-stem (audio.pause) en bij de browserstem (speechSynthesis.pause)
function canPause(){return !!curAudio||"speechSynthesis"in window;}
function updateCtl(){const sb=$("stopBtn"),pb=$("pauseBtn");if(!sb)return;
 sb.hidden=!(talking||busy||wachtStem||curTTS||paused);
 pb.hidden=!((talking||paused)&&canPause());
 pb.querySelector("span").textContent=paused?"Verder":"Pauze";pb.setAttribute("aria-label",paused?"Ga verder":"Pauzeer");
 pb.querySelector("svg").innerHTML=paused?'<path d="M7 5l12 7-12 7z"/>':'<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>';}
function stopAll(){const wasBusy=busy,wacht=wachtStem?wachtTekst:"";stopWachten();tok++;paused=false;stopAudio();try{speechSynthesis.cancel();speechSynthesis.resume();}catch(e){}curTTS=null;talking=false;TL=null;
 if(wacht)$("capText").textContent=wacht;else if(wasBusy)$("capText").textContent="Oké, ik stop.";setMood("happy");updateBase();setStatus("Gestopt",false);}
function togglePause(){if(!canPause())return;
 if(!paused){if(!talking)return;if(curAudio)curAudio.pause();else try{speechSynthesis.pause();}catch(e){}paused=true;pauseAt=performance.now();setStatus("Gepauzeerd",false);}
 else{if(curAudio)curAudio.play().catch(()=>{});else try{speechSynthesis.resume();}catch(e){}tlStart+=performance.now()-pauseAt;paused=false;setStatus("Praat",true);}
 updateCtl();}
$("stopBtn").addEventListener("click",stopAll);$("pauseBtn").addEventListener("click",togglePause);
addEventListener("keydown",e=>{if(e.key!=="Escape")return;if(!$("voiceMenu").hidden){showMenu(false);$("voice").focus();return;}if(micState==="luistert"){cancelMic();return;}if(talking||busy||paused||curTTS)stopAll();});

// ===== Bediening =====
$("bar").addEventListener("submit",e=>{e.preventDefault();const t=$("inp").value.trim();if(!t)return;$("inp").value="";reply(t);});
document.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{const s=+b.dataset.s;setScene(s);reply(["Vertel me over het verleden van ’t Zoet.","Wat gebeurt er nu in ’t Zoet?","Wat is er gepland voor de toekomst van ’t Zoet?"][s]);});
document.querySelectorAll("#starters button").forEach((b,i)=>b.onclick=()=>{const sc=[2,1,0,-1][i];if(sc>=0)setScene(sc);reply(b.textContent);});
// Panelen: standaard dicht, er staat er maar één tegelijk open (ook het stemmenmenu telt mee).
function openPanel(id,btn,on){$(id).classList.toggle("open",on);$(btn).setAttribute("aria-pressed",String(on));}
function showPanel(which){openPanel("about","aboutBtn",which==="about");openPanel("log","logBtn",which==="log");if(which)showMenu(false);}
$("aboutBtn").onclick=()=>showPanel($("about").classList.contains("open")?null:"about");
$("aboutClose").onclick=()=>showPanel(null);
$("kbDate").textContent=new Date(KB[0].gecontroleerd).toLocaleDateString("nl-NL",{day:"numeric",month:"long",year:"numeric"});$("kbCount").textContent=KB.length;
{const L=$("kbList");KB.forEach(it=>{const d=document.createElement("div");d.className="kb";const b=document.createElement("b");b.textContent=it.onderwerp;const p=document.createElement("p");p.textContent=it.tekst;
 const m=document.createElement("div");m.className="meta";const st=document.createElement("span");st.className="st st-"+(STATUS[it.status]||"x");st.textContent=it.status;m.appendChild(st);
 const src=document.createElement(it.bronlink&&/^https:\/\//.test(it.bronlink)?"a":"span");if(src.tagName==="A"){src.href=it.bronlink;src.target="_blank";src.rel="noopener";}src.textContent=it.bronorganisatie+(it.publicatiedatum!=="onbekend"?", "+it.publicatiedatum:"");m.appendChild(src);
 d.append(b,p,m);L.appendChild(d);});}
$("logBtn").onclick=()=>showPanel($("log").classList.contains("open")?null:"log");
$("logClose").onclick=()=>showPanel(null);
// Stemmenmenu (golfjes-icoon): Azure-stemmen, daarna de Nederlandse browserstemmen.
function showMenu(on){const m=$("voiceMenu");m.hidden=!on;$("voice").setAttribute("aria-expanded",String(on));$("voice").setAttribute("aria-pressed",String(on));
 if(!on)return;showPanel(null);loadBrowserVoices();const L=voiceList(),cur=(curVoice()||{}).key;m.textContent="";
 const group=(title,items)=>{if(!items.length)return;const h=document.createElement("h4");h.textContent=title;m.appendChild(h);
  items.forEach(x=>{const b=document.createElement("button");b.type="button";b.setAttribute("role","menuitemradio");b.setAttribute("aria-checked",String(x.key===cur));b.textContent=x.label;b.onclick=()=>pickVoice(x);m.appendChild(b);});};
 group("Azure-stemmen",L.filter(x=>x.type==="a"));group("Stemmen van je browser",L.filter(x=>x.type==="b"));
 (m.querySelector("[aria-checked=true]")||m.querySelector("button")).focus();}
function pickVoice(x){voiceKey=x.key;try{localStorage.setItem("zoet_stem",voiceKey);}catch(e){}showMenu(false);
 perform([{tekst:"Hoi, zo klink ik nu. Wat vind je ervan?",mood:"wink"}]);setTimeout(()=>{$("status").textContent="Stem: "+x.label;},50);}
$("voice").onclick=e=>{e.stopPropagation();showMenu($("voiceMenu").hidden);};
addEventListener("pointerdown",e=>{if(!$("voiceMenu").hidden&&!$("voiceMenu").contains(e.target)&&!$("voice").contains(e.target))showMenu(false);});
// ===== Praten: tik om te beginnen, tik nog eens om te versturen =====
// Standaard: opnemen met MediaRecorder (max. 30 s) en omzetten met Groq Whisper via /api/stt.
// Lukt Whisper niet (geen opname mogelijk, of de server/het netwerk faalt), dan de spraakherkenning van de browser (Web Speech API).
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const CAN_REC=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
const MAX_REC_MS=30000,mic=$("mic"),inp=$("inp"),PH_REST="Tik op de microfoon en stel je vraag";
let useWhisper=CAN_REC,micState="rust",micCancel=false,heard="",partial="",rec=null,recorder=null,recTimer=0;
mic.style.display=(CAN_REC||SR)?"":"none";if(CAN_REC||SR)inp.placeholder=PH_REST;
const MIC_MSG={
 toestemming:"Ik mag de microfoon niet gebruiken. Sta de microfoon toe in je browser (via het slotje naast het adres) of typ je vraag.",
 geenmic:"Ik vind geen microfoon. Sluit er een aan of typ je vraag hieronder.",
 bezet:"De microfoon wordt al door een ander programma gebruikt. Sluit dat programma of typ je vraag.",
 verbindingProbeer:"Ik kan de spraakdienst nu niet bereiken. Tik nog eens op de microfoon om het via je browser te proberen, of typ je vraag.",
 verbinding:"Ik kan de spraakdienst nu niet bereiken. Typ je vraag hieronder.",
 niets:"Ik hoorde niets. Tik op de microfoon en probeer het nog eens, of typ je vraag.",
 druk:"Er wordt nu veel gepraat. Probeer het over een minuutje nog eens, of typ je vraag.",
 anders:"De microfoon startte niet. Probeer het nog eens of typ je vraag."};
function micError(code,msg){console.warn("Berrie: microfoonfout",code);$("capText").textContent=msg;}
// drie standen: rust (rood), luistert (groen met pulserende ring), verwerkt ("Even denken…")
function micUI(s){micState=s;const on=s==="luistert",bz=s==="verwerkt";
 mic.classList.toggle("on",on);mic.classList.toggle("busy",bz);mic.setAttribute("aria-busy",String(bz));
 mic.setAttribute("aria-label",on?"Klaar met praten, versturen":bz?"Even denken":"Praten");
 inp.placeholder=on?"Luistert… tik om te versturen":bz?"Even denken…":PH_REST;
 if(on)setStatus("Luistert… tik om te versturen",true);else if(bz)setStatus("Even denken…",true);else if(!busy&&!talking)setStatus("Klaar",false);}
function stopSpeaking(){tok++;paused=false;stopAudio();curTTS=null;try{speechSynthesis.cancel();speechSynthesis.resume();}catch(e){}talking=false;TL=null;updateBase();}
function sendHeard(){const t=(heard+" "+partial).replace(/\s+/g," ").trim();heard="";partial="";inp.value="";if(t)reply(t);}
// opname -> base64 -> /api/stt -> { text } of { error }
async function transcribe(blob){
 try{const b64=await new Promise((ok,no)=>{const fr=new FileReader();fr.onload=()=>ok(String(fr.result).split(",")[1]||"");fr.onerror=()=>no(fr.error);fr.readAsDataURL(blob);});
  const r=await fetch("/api/stt",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({audio:b64,type:blob.type})});
  let d={};try{d=await r.json();}catch(e){}
  if(!r.ok)return{error:d.error||"http-"+r.status};
  const text=String(d.text||"").trim();return text?{text}:{error:"leeg"};}
 catch(e){return{error:"offline"};}}
async function startWhisper(){micCancel=false;$("capText").textContent="Even de microfoon aanzetten…";
 let stream;
 try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});}
 catch(e){const n=(e&&e.name)||"onbekend";micUI("rust");
  micError(n,n==="NotAllowedError"||n==="SecurityError"?MIC_MSG.toestemming:n==="NotFoundError"||n==="OverconstrainedError"?MIC_MSG.geenmic:n==="NotReadableError"?MIC_MSG.bezet:MIC_MSG.anders);return;}
 const type=["audio/webm;codecs=opus","audio/webm","audio/mp4","audio/ogg;codecs=opus"].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t))||"";
 let r;try{r=new MediaRecorder(stream,{...(type?{mimeType:type}:{}),audioBitsPerSecond:64000});}
 catch(e){stream.getTracks().forEach(t=>t.stop());micUI("rust");micError((e&&e.name)||"recorder",MIC_MSG.anders);return;}
 const parts=[],t0=performance.now();recorder=r;
 r.ondataavailable=e=>{if(e.data&&e.data.size)parts.push(e.data);};
 r.onstop=async()=>{clearTimeout(recTimer);stream.getTracks().forEach(t=>t.stop());recorder=null;
  if(micCancel){micUI("rust");return;}
  const blob=new Blob(parts,{type:r.mimeType||type||"audio/webm"});
  if(performance.now()-t0<600||blob.size<1000){micUI("rust");micError("te-kort",MIC_MSG.niets);return;}
  micUI("verwerkt");$("capText").textContent="Even denken…";
  const res=await transcribe(blob);micUI("rust");
  if(res.text)reply(res.text);
  else if(res.error==="leeg")micError("niets-gehoord",MIC_MSG.niets);
  else if(res.error==="rate_limited")micError("stt-rate_limited",MIC_MSG.druk);
  else if(SR){useWhisper=false;micError("stt-"+res.error,MIC_MSG.verbindingProbeer);} // volgende tik: browserherkenning
  else micError("stt-"+res.error,MIC_MSG.verbinding);};
 r.start();recTimer=setTimeout(()=>{if(r.state==="recording")r.stop();},MAX_REC_MS); // na 30 s vanzelf versturen
 micUI("luistert");$("capText").textContent="Ik luister… tik op de microfoon om te versturen.";}
// terugval: spraakherkenning van de browser (Chrome stuurt het geluid naar Google; kan "network" geven)
function startBrowserSR(){micCancel=false;heard="";partial="";
 const r=new SR();rec=r;let failed=false;
 r.lang="nl-NL";r.interimResults=true;r.continuous=true; // tussenresultaten tonen; blijven luisteren tot de tweede tik
 r.onresult=e=>{if(rec!==r)return;let tmp="";for(let k=e.resultIndex;k<e.results.length;k++){const x=e.results[k];if(x.isFinal)heard=(heard+" "+x[0].transcript).trim();else tmp+=x[0].transcript;}
  partial=tmp;inp.value=(heard+" "+partial).replace(/\s+/g," ").trim();};
 r.onerror=e=>{if(rec!==r)return;failed=true;const c=e.error;
  if(c==="not-allowed"||c==="service-not-allowed")micError(c,MIC_MSG.toestemming);
  else if(c==="audio-capture")micError(c,MIC_MSG.geenmic);
  else if(c==="network")micError(c,MIC_MSG.verbinding);
  else if(c==="no-speech")micError(c,MIC_MSG.niets);
  else if(c!=="aborted")micError(c,MIC_MSG.anders);};
 // de browser stopt ook zelf (stilte, tweede tik, fout): dan versturen, behalve na een fout of Esc
 r.onend=()=>{if(rec!==r)return;rec=null;if(micState!=="luistert")return;micUI("rust");if(micCancel||(failed&&!(heard+partial).trim())){heard="";partial="";inp.value="";}else sendHeard();};
 try{r.start();}catch(e){rec=null;micError((e&&e.name)||"sr-start",MIC_MSG.anders);return;}
 micUI("luistert");$("capText").textContent="Ik luister… tik op de microfoon om te versturen.";}
function cancelMic(){micCancel=true;if(recorder&&recorder.state==="recording")recorder.stop();if(rec){try{rec.abort();}catch(e){}}
 heard="";partial="";inp.value="";micUI("rust");$("capText").textContent="Oké, ik luister niet meer.";}
mic.onclick=()=>{if(micState==="verwerkt")return;
 if(micState==="luistert"){if(recorder){if(recorder.state==="recording")recorder.stop();}else if(rec){try{rec.stop();}catch(e){micUI("rust");sendHeard();}}return;}
 stopSpeaking();
 if(useWhisper&&CAN_REC)startWhisper();else if(SR)startBrowserSR();};
// starten
$("go").onclick=()=>{if(!ready)return;started=true;$("intro").classList.add("gone");$("top").classList.add("on");$("dock").classList.add("on");
 loadBrowserVoices();addMsg("a",GREETING);perform([{tekst:GREETING,mood:"happy",gebaar:"zwaai"}]);};
// Parallax: de achtergrond schuift een paar pixels mee met de muis (alleen met een muis; uit bij prefers-reduced-motion).
// Zet --px en --py (-1..1) op #stage; de CSS van .bg rekent dat om naar een kleine verschuiving.
{const st=$("stage"),fijn=matchMedia("(pointer:fine)"),rustig=matchMedia("(prefers-reduced-motion:reduce)");let tx=0,ty=0,x=0,y=0,loopt=false,vorige=0;
 const zet=()=>{st.style.setProperty("--px",x.toFixed(3));st.style.setProperty("--py",y.toFixed(3));};
 const stap=t=>{const k=1-Math.exp(-Math.min(100,t-(vorige||t))/140);vorige=t;x+=(tx-x)*k;y+=(ty-y)*k;zet();if(Math.abs(tx-x)+Math.abs(ty-y)>.002)requestAnimationFrame(stap);else{loopt=false;vorige=0;}};
 addEventListener("pointermove",e=>{if(e.pointerType!=="mouse"||!fijn.matches||rustig.matches)return;tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;
  if(!loopt){loopt=true;requestAnimationFrame(stap);}},{passive:true});
 rustig.addEventListener("change",()=>{if(rustig.matches){tx=ty=x=y=0;zet();}});}
// Serverfuncties opwarmen zodra de pagina laadt (een lichte GET, zonder externe API), zodat de eerste vraag niet extra traag is
for(const p of["chat","tts","stt"])fetch("/api/"+p,{cache:"no-store"}).catch(()=>{});
loadAll().then(()=>{$("go").disabled=false;$("goLabel").textContent="Start gesprek";$("loadNote").textContent=(CAN_REC||SR)?"Zet je geluid aan. Je kunt praten via de microfoon of typen.":"Zet je geluid aan. Praten werkt niet in deze browser (wel in bijvoorbeeld Chrome, Edge of Safari); typen kan altijd.";
  setTimeout(()=>$("loader").classList.add("gone"),300);}) // even 100% laten zien, dan wegfaden naar het startscherm
 .catch(e=>{console.error(e);$("goLabel").textContent="Laden mislukt";$("loadNote").textContent="Het 3D-model kon niet geladen worden. Ververs de pagina om het opnieuw te proberen.";
  window.berrieLaadFout&&window.berrieLaadFout("Het 3D-model van Berrie kon niet geladen worden. Controleer je internetverbinding en probeer het opnieuw.");});
