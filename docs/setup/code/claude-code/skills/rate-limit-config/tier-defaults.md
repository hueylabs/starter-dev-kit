# Default tiers (from Rate Limiter agent)

| Tier | Window | Limit | Key |
|------|--------|-------|-----|
| auth | 15m | 5 | ip |
| auth_otp | 1h | 3 | email |
| api_authenticated | 1m | 100 | user_id |
| api_public | 1m | 20 | ip |
| forms | 1h | 3 | ip |
| uploads | 1h | 10 | user_id |

Override per project with justification in brief or threat model if weaker.
