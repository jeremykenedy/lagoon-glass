precision highp float;
varying vec2 uv;
uniform float time, aspect, intensity, palette, density;
uniform sampler2D noiseTex;

vec3 field(vec2 p) {
    vec2 f = fract(p);
    return texture2D(noiseTex,(floor(p)+f*f*(3.-2.*f)+.5)/256.).rgb;
}

float focus(vec2 p, float t) {
    p += (field(p*.32 + vec2(t*.06,-t*.07)).xy-.5)*2.6;
    float s = sin(p.x+t*.48);
    float v = sin(dot(p,vec2(.43,.91))-t*.39);
    float w = sin(dot(p,vec2(-.76,.65))+t*.41);
    float xx = 1.+1.28*s+.24*v+.72*w;
    float yy = 1.+1.06*v+.53*w;
    float xy = .49*v-.62*w;
    float det = xx*yy-xy*xy;
    return pow(.058/(abs(det)+.058),.76);
}

void main() {
    vec2 p = (uv-.5)*vec2(aspect,1.);
    float t = time*.85;
    float scale = 17.+density*6.;
    vec2 flow = field(p*5.+vec2(.22,-.21)*t).rg-.5;
    flow += .42*(field(p*12.-flow-vec2(.45,.41)*t).gb-.5);
    vec2 q = p + flow*.031;
    vec2 tiles = mat2(.9659,.2588,-.2588,.9659)*q*26./(1.+q.y*.25);
    vec2 cell = floor(tiles);
    vec2 edge = .5-abs(fract(tiles)-.5);
    float grout = 1.-smoothstep(.012,.047,min(edge.x,edge.y));
    float variation = field(cell*3.13+7.).r;
    float grain = field(q*460.).r;
    vec3 tile = vec3(.025,.22,.31);
    vec3 lightColor = vec3(.52,.96,1.);
    if(palette>.5) {
        tile = vec3(.008,.05,.17);
        lightColor = vec3(.36,.68,1.);
    }
    if(palette>1.5) {
        tile = vec3(.018,.21,.145);
        lightColor = vec3(.55,1.,.76);
    }
    tile *= .59+variation*.53+grain*.12;
    tile *= 1.-.43*grout;
    float ca = focus(q*scale,t)+focus(q*scale*1.37+13.,-t*.72)*.48;
    float depth = .38+.42*field(p*1.65+41.).r+.29*uv.y;
    vec3 col = tile*depth + lightColor*ca*depth*.64;
    vec2 glint = flow + vec2(.3,-.19) + p*.5;
    col += vec3(1.,.97,.89)*(.11*exp(-dot(glint,glint)*12.)+1.6*exp(-dot(glint,glint)*380.));
    col *= 1.-.36*dot(uv-.5,uv-.5);
    gl_FragColor = vec4(pow(1.-exp(-col*intensity*1.55),vec3(.85)),1.);
}
