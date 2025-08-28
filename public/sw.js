const CACHE_NAME = 'test2'
const urlsToCache = ['/', '/index.html']

self.addEventListener('install', event => {
	console.log('🏗️ Install event fired!');
	// self.skipWaiting();
	event.waitUntil(
		caches.open(CACHE_NAME)
		.then(cache => {
			console.log('📦 Opened cache');
			return cache.addAll(urlsToCache)
		})
		.then(() => {
			console.log('✅ All resources cached');
		})
		.catch(err => {
			console.error('❌ Caching failed:', err);
		})
	)
	// event.waitUntil(
	// 	caches.open(CACHE_NAME)
	// 	.then(cache => {
	// 		console.log('📦 Opened cache');

	// 		// 逐个缓存资源，记录成功和失败
	// 		const cachePromises = urlsToCache.map(url => {
	// 			return fetch(url, {
	// 					credentials: 'same-origin'
	// 				})
	// 				.then(response => {
	// 					if (!response.ok) {
	// 						throw new Error(`HTTP ${response.status} for ${url}`);
	// 					}
	// 					console.log(`✅ Cached: ${url}`);
	// 					return cache.put(url, response);
	// 				})
	// 				.catch(err => {
	// 					console.error(`❌ Failed to cache ${url}:`, err.message);
	// 					// 不抛出错误，继续处理其他资源
	// 				});
	// 		});

	// 		return Promise.all(cachePromises);
	// 	})
	// 	.then(() => {
	// 		console.log('✅ Cache population completed');
	// 	})
	// 	.catch(err => {
	// 		console.error('❌ Cache population failed:', err);
	// 	})
	// );
})

// 监听 fetch 事件
self.addEventListener('fetch', event => {
	event.respondWith(
		// 策略1：缓存优先，失败再请求网络
		caches.match(event.request)
		.then(response => response || fetch(event.request))

		// 策略2：网络优先，失败再用缓存（示例）
		/*
		fetch(event.request)
		  .then(networkResponse => {
		    // 克隆响应以缓存
		    const responseClone = networkResponse.clone();
		    caches.open(CACHE_NAME)
		      .then(cache => cache.put(event.request, responseClone));
		    return networkResponse;
		  })
		  .catch(() => caches.match(event.request))
		*/
	);
});

// self.addEventListener('fetch', event => {
// 	event.respondWith(
// 		caches.match(event.request)
// 		.then(response => {
// 			console.log(response)
// 			// 如果缓存中有响应，返回它
// 			if (response) {
// 				return response;
// 			}

// 			// 否则尝试从网络获取
// 			return fetch(event.request)
// 				.catch(() => {
// 					// 网络请求失败，提供回退方案
// 					if (event.request.headers.get('accept').includes('text/html')) {
// 						// 对于HTML请求，返回缓存的离线页面
// 						return caches.match('/offline.html');
// 					}
// 					// 对于其他资源，可以返回一个默认响应
// 					return new Response('Offline content not available');
// 				});
// 		})
// 	);
// });

self.addEventListener('activate', event => {
	console.log(222, event)
	// event.waitUntil(self.clients.claim());
	const cacheWhitelist = [CACHE_NAME];
	event.waitUntil(
		caches.keys().then(cacheNames =>
			Promise.all(
				cacheNames.map(cacheName => {
					// 删除不在白名单中的旧缓存
					if (!cacheWhitelist.includes(cacheName)) {
						return caches.delete(cacheName);
					}
				})
			)
		)
	);
});