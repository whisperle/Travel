// Public entry transport. The bound handbook Worker owns all content, data and authentication.
export default {
  async fetch(request,env){
    const url=new URL(request.url);
    const safe=['GET','HEAD','OPTIONS'].includes(request.method);
    if(!safe&&request.headers.get('Origin')!==url.origin)return new Response('请求来源不匹配。',{status:403,headers:{'Cache-Control':'private, no-store'}});
    if(!env.HANDBOOK)return new Response('旅行手册正在连接，请稍后再试。',{status:503,headers:{'Cache-Control':'private, no-store'}});
    const origin='https://norway-travel.cl6707.workers.dev';
    const headers=new Headers(request.headers);
    headers.delete('Host');
    if(headers.has('Origin'))headers.set('Origin',origin);
    if(headers.has('Referer'))headers.set('Referer',origin+'/');
    const upstream=new Request(origin+url.pathname+url.search,{method:request.method,headers,body:['GET','HEAD'].includes(request.method)?undefined:request.body,duplex:'half',redirect:'manual'});
    return env.HANDBOOK.fetch(upstream);
  }
};
